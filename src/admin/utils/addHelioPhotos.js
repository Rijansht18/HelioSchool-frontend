// Utility script to add photos from public/helio folder to gallery
// This should be run from the admin gallery page or as a separate utility

const photoMappings = [
  // Student photos
  { filename: 'student1.jpeg', title: 'Student Activity 1', category: 'Academic', classLevel: 'Playgroup', description: 'Students engaged in learning activities' },
  { filename: 'student2.jpeg', title: 'Student Activity 2', category: 'Academic', classLevel: 'Nursery', description: 'Interactive learning session' },
  { filename: 'student3.jpeg', title: 'Student Activity 3', category: 'Academic', classLevel: 'LKG', description: 'Classroom learning environment' },
  { filename: 'student4.jpeg', title: 'Student Activity 4', category: 'Academic', classLevel: 'UKG', description: 'Students working together' },
  { filename: 'student5.jpeg', title: 'Student Activity 5', category: 'Academic', classLevel: 'Class 1', description: 'Educational activities' },
  { filename: 'student6.jpeg', title: 'Student Activity 6', category: 'Academic', classLevel: 'Class 2', description: 'Learning through play' },
  { filename: 'student7.jpeg', title: 'Student Activity 7', category: 'Academic', classLevel: 'Class 3', description: 'Creative learning session' },
  { filename: 'student8.jpeg', title: 'Student Activity 8', category: 'Academic', classLevel: 'Class 4', description: 'Students in classroom' },
  { filename: 'student9.jpeg', title: 'Student Activity 9', category: 'Academic', classLevel: 'Class 5', description: 'Group learning activity' },
  { filename: 'student10.jpeg', title: 'Student Activity 10', category: 'Academic', classLevel: 'Playgroup', description: 'Early childhood education' },
  
  // Teacher-student interaction
  { filename: 'student-teacher.jpeg', title: 'Teacher-Student Interaction', category: 'Academic', classLevel: '', description: 'Quality teacher-student interaction in classroom' },
  
  // Program activities
  { filename: 'program1.jpeg', title: 'Educational Program 1', category: 'Events', classLevel: '', description: 'Special educational program for students' },
  { filename: 'program2.jpeg', title: 'Educational Program 2', category: 'Events', classLevel: '', description: 'Interactive learning program' },
  { filename: 'program3.jpeg', title: 'Educational Program 3', category: 'Events', classLevel: '', description: 'School program activities' },
  { filename: 'program4.jpeg', title: 'Educational Program 4', category: 'Events', classLevel: '', description: 'Student engagement program' },
  
  // Celebrations
  { filename: 'celebration1.jpeg', title: 'School Celebration 1', category: 'Cultural', classLevel: '', description: 'School celebration and cultural activities' },
  { filename: 'celebration2.jpeg', title: 'School Celebration 2', category: 'Cultural', classLevel: '', description: 'Festival celebration at school' },
  
  // Graduations
  { filename: 'graduation1.jpeg', title: 'Graduation Ceremony 1', category: 'Events', classLevel: 'UKG', description: 'Graduation ceremony for UKG students' },
  { filename: 'graduation2.jpeg', title: 'Graduation Ceremony 2', category: 'Events', classLevel: 'Class 5', description: 'Annual graduation celebration' }
];

// Function to convert public folder images to gallery entries
export const addHelioPhotosToGallery = async (createGalleryFunction) => {
  const results = [];
  
  for (const photo of photoMappings) {
    try {
      // Create a mock file object from public folder path
      const response = await fetch(`/helio/${photo.filename}`);
      const blob = await response.blob();
      const file = new File([blob], photo.filename, { type: blob.type });
      
      // Create form data
      const formData = new FormData();
      formData.append('title', photo.title);
      formData.append('category', photo.category);
      formData.append('description', photo.description);
      formData.append('classLevel', photo.classLevel);
      formData.append('image', file);
      
      // Add to gallery
      const result = await createGalleryFunction(formData);
      results.push({ filename: photo.filename, success: true, result });
      
      console.log(`✅ Added ${photo.filename} to gallery`);
    } catch (error) {
      console.error(`❌ Failed to add ${photo.filename}:`, error);
      results.push({ filename: photo.filename, success: false, error: error.message });
    }
  }
  
  return results;
};

export default photoMappings;