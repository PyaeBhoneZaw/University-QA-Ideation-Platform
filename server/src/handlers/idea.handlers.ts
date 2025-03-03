import { supabase } from '../lib/supabase';
import {
  CreateIdeaSchema,
  GetIdeasSchema,
  UpdateIdeaSchema,
} from '../schemas/idea.schemas';
import {
  createIdea,
  getIdeas,
  deleteIdea,
  updateIdea,
  getIdeaById,
} from '../services/idea.service';
import { handler } from '../utils/handler.utils';
import { pinoLogger } from '../utils/logger';
import { nanoid } from 'nanoid';
// Add slugify import
import slugify from 'slugify';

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
  const result = await getIdeas(req.query as GetIdeasSchema);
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
  const result = await getIdeaById(Number(id));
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
    const uniqueFileName = `${slugifiedName}-${nanoid(10)}.${fileExtension}`;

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
