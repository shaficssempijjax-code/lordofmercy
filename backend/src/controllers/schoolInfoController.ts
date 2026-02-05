import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const getSchoolInfo = async (req: Request, res: Response) => {
  try {
    let schoolInfo = await prisma.schoolInfo.findFirst();

    if (!schoolInfo) {
      // Create default school info if not exists
      schoolInfo = await prisma.schoolInfo.create({
        data: {
          name: 'Lord of Mercy Nursery & Primary School',
          motto: 'God Is Able',
          description: 'Nurturing young minds with faith, knowledge, and excellence in the heart of Lusaze, Kampala.',
          address: 'Lusaze, Kampala',
          city: 'Kampala',
          country: 'Uganda',
          phone1: '+256 700 123 456',
          phone2: '+256 772 987 654',
          email1: 'info@lordofmercy.ac.ug',
          email2: 'admissions@lordofmercy.ac.ug',
          weekdayHours: 'Mon - Fri: 8:00 AM - 5:00 PM',
          saturdayHours: 'Sat: 9:00 AM - 1:00 PM',
          studentsCount: '500+',
          teachersCount: '30+',
          yearsCount: '15+',
          passRate: '98%'
        }
      });
    }

    return res.json({
      success: true,
      data: { schoolInfo }
    });
  } catch (error) {
    console.error('Get school info error:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

export const updateSchoolInfo = async (req: Request, res: Response) => {
  try {
    const {
      name,
      motto,
      description,
      logo,
      favicon,
      address,
      city,
      country,
      phone1,
      phone2,
      email1,
      email2,
      facebook,
      twitter,
      instagram,
      youtube,
      weekdayHours,
      saturdayHours,
      studentsCount,
      teachersCount,
      yearsCount,
      passRate
    } = req.body;

    let schoolInfo = await prisma.schoolInfo.findFirst();

    if (schoolInfo) {
      // Update existing
      schoolInfo = await prisma.schoolInfo.update({
        where: { id: schoolInfo.id },
        data: {
          name,
          motto,
          description,
          logo,
          favicon,
          address,
          city,
          country,
          phone1,
          phone2,
          email1,
          email2,
          facebook,
          twitter,
          instagram,
          youtube,
          weekdayHours,
          saturdayHours,
          studentsCount,
          teachersCount,
          yearsCount,
          passRate
        }
      });
    } else {
      // Create new
      schoolInfo = await prisma.schoolInfo.create({
        data: {
          name,
          motto,
          description,
          logo,
          favicon,
          address,
          city,
          country,
          phone1,
          phone2,
          email1,
          email2,
          facebook,
          twitter,
          instagram,
          youtube,
          weekdayHours,
          saturdayHours,
          studentsCount,
          teachersCount,
          yearsCount,
          passRate
        }
      });
    }

    return res.json({
      success: true,
      message: 'School info updated successfully',
      data: { schoolInfo }
    });
  } catch (error) {
    console.error('Update school info error:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};
