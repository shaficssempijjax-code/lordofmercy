import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const getAdmissionInfo = async (req: Request, res: Response) => {
  try {
    let admission = await prisma.admission.findFirst({
      where: { isActive: true }
    });

    if (!admission) {
      // Create default admission info if not exists
      admission = await prisma.admission.create({
        data: {
          title: 'Admissions Open',
          subtitle: 'Applications are now open for the 2025 academic year. Start your child\'s journey with us today.',
          steps: [
            'Submit Application: Fill out the online application form with your child\'s details.',
            'Schedule Visit: Book a school tour and meet with our admissions team.',
            'Complete Enrollment: Submit required documents and complete the enrollment process.'
          ],
          helpText: 'Our admissions team is here to assist you with any questions.',
          isActive: true
        }
      });
    }

    return res.json({
      success: true,
      data: { admission }
    });
  } catch (error) {
    console.error('Get admission info error:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

export const updateAdmissionInfo = async (req: Request, res: Response) => {
  try {
    const { title, subtitle, steps, helpText, isActive } = req.body;

    let admission = await prisma.admission.findFirst();

    if (admission) {
      admission = await prisma.admission.update({
        where: { id: admission.id },
        data: {
          title,
          subtitle,
          steps,
          helpText,
          isActive
        }
      });
    } else {
      admission = await prisma.admission.create({
        data: {
          title,
          subtitle,
          steps: steps || [],
          helpText,
          isActive: true
        }
      });
    }

    return res.json({
      success: true,
      message: 'Admission info updated successfully',
      data: { admission }
    });
  } catch (error) {
    console.error('Update admission info error:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};
