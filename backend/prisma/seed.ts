import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Starting database seed...');

  // Create super admin user
  const superAdminPassword = await bcrypt.hash('admin123', 10);
  const superAdmin = await prisma.user.upsert({
    where: { email: 'superadmin@lordofmercy.ac.ug' },
    update: {},
    create: {
      email: 'superadmin@lordofmercy.ac.ug',
      password: superAdminPassword,
      name: 'Super Admin',
      role: 'SUPER_ADMIN',
      isActive: true
    }
  });
  console.log('Super admin created:', superAdmin.email);

  // Create admin user
  const adminPassword = await bcrypt.hash('admin123', 10);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@lordofmercy.ac.ug' },
    update: {},
    create: {
      email: 'admin@lordofmercy.ac.ug',
      password: adminPassword,
      name: 'Admin',
      role: 'ADMIN',
      isActive: true
    }
  });
  console.log('Admin created:', admin.email);

  // Create school info
  const schoolInfo = await prisma.schoolInfo.upsert({
    where: { id: '' },
    update: {},
    create: {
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
      facebook: 'https://facebook.com/lordofmercy',
      twitter: 'https://twitter.com/lordofmercy',
      instagram: 'https://instagram.com/lordofmercy',
      weekdayHours: 'Mon - Fri: 8:00 AM - 5:00 PM',
      saturdayHours: 'Sat: 9:00 AM - 1:00 PM',
      studentsCount: '500+',
      teachersCount: '30+',
      yearsCount: '15+',
      passRate: '98%'
    }
  });
  console.log('School info created:', schoolInfo.name);

  // Create hero section
  const hero = await prisma.heroSection.upsert({
    where: { id: '' },
    update: {},
    create: {
      title: 'Lord of Mercy',
      subtitle: 'Nursery & Primary School',
      description: 'Nurturing young minds with faith, knowledge, and excellence in the heart of Lusaze, Kampala.',
      ctaPrimary: 'Apply Now',
      ctaSecondary: 'Learn More',
      isActive: true
    }
  });
  console.log('Hero section created:', hero.title);

  // Create about section
  const about = await prisma.aboutSection.upsert({
    where: { id: '' },
    update: {},
    create: {
      title: 'Our Foundation',
      subtitle: 'Building a strong foundation for tomorrow\'s leaders through faith and education.',
      mission: 'To provide quality, holistic education that develops the intellectual, spiritual, moral, and physical potential of every child, preparing them to be responsible citizens and future leaders who serve God and community.',
      vision: 'To be a leading center of academic excellence and Christian values in Uganda, producing well-rounded individuals who excel academically, live uprightly, and contribute positively to society.',
      isActive: true
    }
  });
  console.log('About section created:', about.title);

  // Create features
  const features = [
    {
      title: 'Faith-Based Education',
      description: 'We integrate Christian values into every aspect of learning, nurturing children to grow spiritually while excelling academically.',
      icon: 'church',
      order: 0
    },
    {
      title: 'Academic Excellence',
      description: 'Our dedicated teachers use modern teaching methods to ensure every child achieves their full academic potential.',
      icon: 'book',
      order: 1
    },
    {
      title: 'Holistic Development',
      description: 'We focus on developing the whole child - intellectually, physically, socially, and emotionally.',
      icon: 'heart',
      order: 2
    },
    {
      title: 'Discipline',
      description: 'Fostering self-control and respect for rules and others.',
      icon: 'shield',
      order: 3
    }
  ];

  for (const feature of features) {
    await prisma.feature.create({
      data: {
        ...feature,
        isActive: true
      }
    });
  }
  console.log('Features created:', features.length);

  // Create programs
  const programs = [
    {
      title: 'Nursery Section',
      subtitle: 'Ages 3-6 Years',
      description: 'Our nursery program provides a nurturing environment where young children develop foundational skills through play-based learning, creative activities, and early social interaction.',
      features: ['Play-based learning approach', 'Early literacy and numeracy', 'Creative arts and crafts', 'Motor skills development', 'Social skills building'],
      order: 0
    },
    {
      title: 'Primary Section',
      subtitle: 'P1 - P7 Classes',
      description: 'Our primary program follows the Ugandan curriculum with a focus on academic excellence, critical thinking, and character development to prepare students for secondary education.',
      features: ['Comprehensive Ugandan curriculum', 'Science and computer labs', 'Sports and physical education', 'Leadership development', 'Exam preparation support'],
      order: 1
    },
    {
      title: 'Extracurricular Activities',
      subtitle: 'Beyond the Classroom',
      description: 'We offer a wide range of extracurricular activities to help students discover their talents, build confidence, and develop well-rounded personalities.',
      features: ['Sports and athletics', 'Music, dance, and drama', 'Art and craft clubs', 'Debate and public speaking', 'Scouting and girl guides'],
      order: 2
    }
  ];

  for (const program of programs) {
    await prisma.program.create({
      data: {
        ...program,
        isActive: true
      }
    });
  }
  console.log('Programs created:', programs.length);

  // Create gallery images
  const galleryImages = [
    { title: 'Classroom', category: 'CLASSROOM', order: 0 },
    { title: 'Early Learning', category: 'CLASSROOM', order: 1 },
    { title: 'Dedicated Teachers', category: 'STAFF', order: 2 },
    { title: 'Science Experiments', category: 'STEM', order: 3 },
    { title: 'Music & Arts', category: 'ARTS', order: 4 },
    { title: 'Play Time', category: 'ACTIVITIES', order: 5 },
    { title: 'Sports Day', category: 'SPORTS', order: 6 }
  ];

  for (const image of galleryImages) {
    await prisma.galleryImage.create({
      data: {
        ...image,
        image: '',
        isActive: true
      }
    });
  }
  console.log('Gallery images created:', galleryImages.length);

  // Create testimonials
  const testimonials = [
    {
      name: 'Sarah Namukasa',
      role: 'Parent',
      content: 'Lord of Mercy has been a blessing to our family. My daughter has grown so much academically and spiritually. The teachers are dedicated and caring.',
      rating: 5,
      order: 0
    },
    {
      name: 'John Mukasa',
      role: 'Parent',
      content: 'The best decision we made was enrolling our son here. The discipline and academic excellence are unmatched. Highly recommended!',
      rating: 5,
      order: 1
    },
    {
      name: 'Grace Auma',
      role: 'Parent',
      content: 'I love how the school balances academics with Christian values. My children have developed strong character and excellent academic performance.',
      rating: 5,
      order: 2
    }
  ];

  for (const testimonial of testimonials) {
    await prisma.testimonial.create({
      data: {
        ...testimonial,
        isActive: true
      }
    });
  }
  console.log('Testimonials created:', testimonials.length);

  // Create admission info
  const admission = await prisma.admission.upsert({
    where: { id: '' },
    update: {},
    create: {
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
  console.log('Admission info created:', admission.title);

  console.log('Database seed completed successfully!');
}

main()
  .catch((e) => {
    console.error('Error during seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
