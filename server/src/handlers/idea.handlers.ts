import JSZip from 'jszip';
import { supabase } from '../lib/supabase';
import {
  CreateIdeaSchema,
  GetIdeasSchema,
  UpdateIdeaSchema,
  getIdeasSchema,
} from '../schemas/idea.schemas';
import {
  createIdea,
  getIdeas,
  deleteIdea,
  updateIdea,
  getIdeaById,
  getAnonymousIdeas,
  getIdeasWithNoComments,
  getIdeasWithMostComments,
  getIdeasByDepartment,
  getMostPopularIdeas,
  getMostViewedIdeas,
  getIdeasByCategories,
} from '../services/idea.service';
import { handler } from '../utils/handler.utils';
import { pinoLogger } from '../utils/logger';
// Add slugify import
import slugify from 'slugify';
import prisma from '../prisma';
import { Role, ROLES } from '../constants/role.constants';
import { AppError } from '../utils/errors.utils';
import { format } from 'fast-csv';
import { assertAndReturnAcademicYear } from '../utils/academic-year.utils';

const bucketUrl =
  process.env.SUPABASE_PROJECT_URL + '/storage/v1/object/public/';

export const createIdeaHandler = handler(async (req, res) => {
  const result = await createIdea(req.body as CreateIdeaSchema, req.user!.id);
  res.status(201).json({
    success: true,
    result,
  });
});

export const getIdeasHandler = handler(async (req, res) => {
  const query = getIdeasSchema.parse({
    page: req.query.page ? parseInt(req.query.page as string) : 1,
    limit: req.query.limit ? parseInt(req.query.limit as string) : 20,
    isAnonymous:
      req.query.isAnonymous ? req.query.isAnonymous === 'true' : undefined,
    noComments:
      req.query.noComments ? req.query.noComments === 'true' : undefined,
  });

  const result = await getIdeas(query, req.user.id);
  res.json({
    success: true,
    result,
  });
});

export const deleteIdeaHandler = handler(async (req, res) => {
  const { id } = req.params;
  const result = await deleteIdea(Number(id), req.user!.id);
  res.json({
    success: true,
    result,
  });
});

export const updateIdeaHandler = handler(async (req, res) => {
  const { id } = req.params;
  const result = await updateIdea(
    Number(id),
    req.body as UpdateIdeaSchema,
    req.user!.id,
  );
  res.json({
    success: true,
    result,
  });
});

export const getIdeaByIdHandler = handler(async (req, res) => {
  const { id } = req.params;
  const result = await getIdeaById(Number(id), req.user.id);
  res.json({
    success: true,
    result,
  });
});

// Handler to get anonymous ideas
export const getAnonymousIdeasHandler = handler(async (req, res) => {
  const result = await getAnonymousIdeas();
  res.json({
    success: true,
    result,
  });
});

// Handler to get ideas with no comments
export const getIdeasWithNoCommentsHandler = handler(async (req, res) => {
  const result = await getIdeasWithNoComments();
  res.json({
    success: true,
    result,
  });
});

// Handler to get ideas with the most comments
export const getIdeasWithMostCommentsHandler = handler(async (req, res) => {
  const result = await getIdeasWithMostComments();
  console.log('Ideas with no comments:', result);
  res.json({
    success: true,
    result,
  });
});

// Handler to get ideas by department
export const getIdeasByDepartmentHandler = handler(async (req, res) => {
  const { departmentId } = req.query;
  const result = await getIdeasByDepartment(Number(departmentId));
  res.json({
    success: true,
    result,
  });
});

// Handler to get most popular ideas
export const getMostPopularIdeasHandler = handler(async (req, res) => {
  const result = await getMostPopularIdeas();
  res.json({
    success: true,
    result,
  });
});

// Handler to get most viewed ideas
export const getMostViewedIdeasHandler = handler(async (req, res) => {
  const result = await getMostViewedIdeas();
  res.json({
    success: true,
    result,
  });
});

export const uploadFileHandler = handler(async (req, res) => {
  const logger = pinoLogger.child({ context: 'uploadFileHandler' });
  try {
    const file = req.file;
    if (!file) {
      res.status(400).json({
        success: false,
        result: null,
        message: 'No file uploaded',
      });
      return;
    }

    // Process the filename to create a slugified version with nanoid
    const fileExtension = file.originalname.split('.').pop();
    const fileName = file.originalname.substring(
      0,
      file.originalname.lastIndexOf('.'),
    );
    const slugifiedName = slugify(fileName, { lower: true });
    const uniqueFileName = `${slugifiedName}-${Date.now()}.${fileExtension}`;

    const { data, error } = await supabase.storage
      .from('idea-docs')
      .upload(uniqueFileName, file.buffer, {
        contentType: file.mimetype,
      });
    if (error) {
      logger.error(error);
      res.status(500).json({
        success: false,
        result: null,
        message: error.message,
      });
      return;
    }
    logger.debug({ data }, 'File uploaded');
    res.json({
      success: true,
      result: {
        url: bucketUrl + data.fullPath,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      result: null,
      message: (error as Error).message,
    });
  }
});

//get idea by category
export const getIdeasByCategoriesHandler = handler(async (req, res) => {
  const { categoryIds } = req.query;

  // Ensure categoryIds is an array of numbers
  const categoryIdsArray = Array.isArray(categoryIds)
    ? categoryIds.map(Number)
    : [Number(categoryIds)];

  const result = await getIdeasByCategories(categoryIdsArray);

  res.json({
    success: true,
    result: result || [], // Ensure result is always an array
  });
});

export const downloadIdeaAttachmentHandler = handler(async (req, res) => {
  const logger = pinoLogger.child({ context: 'downloadIdeaAttachmentHandler' });
  assertQaManager(req.user);
  const { id } = req.params;
  const zip = new JSZip();
  const idea = await prisma.idea.findUniqueOrThrow({
    where: { id: Number(id) },
  });
  if (idea.attachedFile) {
    const path = new URL(idea.attachedFile).pathname.split('/').pop()!;
    console.log(path);
    const { data, error } = await supabase.storage
      .from('idea-docs')
      .download(path);
    if (error) {
      logger.error('Error downloading file from supabase', error);
      res
        .status(500)
        .json({ success: false, message: 'Error downloading file' });
      return;
    }
    zip.file(`${idea.title}-attachments`, await data.arrayBuffer());
    const zipBuffer = await zip.generateAsync({ type: 'nodebuffer' });
    res.set('Content-Type', 'application/zip');
    res.set(
      'Content-Disposition',
      `attachment; filename=${idea.title}-attachments.zip`,
    );
    res.send(zipBuffer);
    return;
  }
  logger.warn('No attachments found for idea', { ideaId: idea.id });
  res.status(404).json({ error: 'No attachments found' });
  return;
});

export const downloadIdeasCsvHandler = handler(async (req, res) => {
  assertQaManager(req.user);
  const ideas = await prisma.idea.findMany({
    include: {
      author: {
        select: {
          email: true,
        },
      },
    },
  });

  const csvStream = format({ headers: true });
  res.setHeader('Content-Type', 'text/csv');
  res.setHeader('Content-Disposition', 'attachment; filename="ideas.csv"');

  csvStream.pipe(res);
  ideas.forEach((idea) => {
    csvStream.write({
      id: idea.id,
      title: idea.title,
      description: idea.description,
      authorEmail: idea.author.email,
      createdAt: idea.createdTime.toISOString(),
    });
  });
  csvStream.end();
});

export const downloadIdeasHandler = handler(async (req, res) => {
  const { startDate, finalDate } = await assertAndReturnAcademicYear();
  const logger = pinoLogger.child({ context: 'downloadIdeasHandler' });
  const ideas = await prisma.idea.findMany({
    include: {
      author: {
        select: {
          email: true,
        },
      },
    },
    where: {
      createdTime: {
        gte: startDate,
        lte: finalDate,
      },
    },
  });

  const zip = new JSZip();
  const csvStream = format({ headers: true });
  const csvData: string[] = [];

  // Write CSV data to a string array
  csvStream.on('data', (chunk) => csvData.push(chunk.toString()));
  ideas.forEach((idea) => {
    csvStream.write({
      id: idea.id,
      title: idea.title,
      description: idea.description,
      authorEmail: idea.author.email,
      createdAt: idea.createdTime.toISOString(),
    });
  });
  csvStream.end();

  zip.file('ideas.csv', csvData.join(''));

  for (const idea of ideas) {
    if (idea.attachedFile) {
      const path = new URL(idea.attachedFile).pathname.split('/').pop()!;
      const ext = path.split('.').pop();
      try {
        const { data, error } = await supabase.storage
          .from('idea-docs')
          .download(path);
        if (error) {
          logger.error('Error downloading file from supabase', { error, path });
          continue;
        }
        zip.file(`${idea.title}-attachment.${ext}`, await data.arrayBuffer());
      } catch (err) {
        logger.error('Unexpected error downloading attachment', { err, path });
      }
    }
  }

  // Generate the zip and send it as a response
  const zipBuffer = await zip.generateAsync({ type: 'nodebuffer' });
  res.setHeader('Content-Type', 'application/zip');
  res.setHeader('Content-Disposition', 'attachment; filename="ideas.zip"');
  res.send(zipBuffer);
});

function assertQaManager(user: {
  role: Role;
}): user is { role: typeof ROLES.QA_MANAGER } {
  if (user.role !== ROLES.QA_MANAGER) {
    throw new AppError('Forbidden', 403);
  }
  return true;
}
