import { Request, Response } from 'express';
import * as academicYearService from '../services/academic-year.services';
import { AppError } from '../utils/errors.utils';

// Create a new academic year
export const createAcademicYearHandler = async (req: Request, res: Response) => {
  try {
    const academicYear = await academicYearService.createAcademicYear(req.body);
    res.status(201).json({ success: true, result: academicYear });
  } catch (error) {
    if (error instanceof AppError) {
      res.status(error.statusCode).json({ success: false, error: error.message });
    } else {
      res.status(500).json({ success: false, error: 'Failed to create academic year' });
    }
  }
};

// Get all academic years
export const getAcademicYearsHandler = async (req: Request, res: Response) => {
  try {
    const academicYears = await academicYearService.getAcademicYears();
    res.json({ success: true, result: academicYears });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to fetch academic years' });
  }
};

// Get an academic year by ID
export const getAcademicYearByIdHandler = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const academicYear = await academicYearService.getAcademicYearById(Number(id));
    if (!academicYear) {
      throw new AppError('Academic year not found', 404);
    }
    res.json({ success: true, result: academicYear });
  } catch (error) {
    if (error instanceof AppError) {
      res.status(error.statusCode).json({ success: false, error: error.message });
    } else {
      res.status(500).json({ success: false, error: 'Internal Server Error' });
    }
  }
};

// Update academic date
export const updateAcademicYearHandler = async (req: Request, res: Response) => {
  try {
    const updatedAcademicYear = await academicYearService.updateAcademicYear(
      Number(req.params.id),
      req.body,
    );
    if (!updatedAcademicYear) {
      throw new AppError('Academic year not found', 404);
    }
    res.json({ success: true, result: updatedAcademicYear });
  } catch (error) {
    if (error instanceof AppError) {
      res.status(error.statusCode).json({ success: false, error: error.message });
    } else {
      console.error('Unexpected error:', error);
      res.status(500).json({ success: false, error: 'Failed to update academic year' });
    }
  }
};