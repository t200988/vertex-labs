
import axiosInstance from "./axios";

export const submitHomework = async ({
  homeworkId,
  courseStudentId,
  files,
}) => {
  // Step 1: Register homework submission
  const submissionResponse = await axiosInstance.post(
    "/Session/AddCourseUserHomeWork",
    {
      hwid: homeworkId,
      cstudentId: courseStudentId,
    }
  );

  const courseUserHomeWorkId = submissionResponse.data.id;

  if (!courseUserHomeWorkId) {
    throw new Error("شناسه ارسال تکلیف دریافت نشد.");
  }

  // Step 2: Upload homework files
  const formData = new FormData();

  formData.append("CourseUserHomeWorkId", courseUserHomeWorkId);

  files.forEach((file) => {
    formData.append("ExerciseFiles", file);
  });

  files.forEach((file) => {
  console.log({
    name: file.name,
    type: file.type,
    size: file.size,
  });
});

console.log("FormData:", formData);
console.log("Files:", files);
console.log("File details:", files.map(file => ({
  name: file.name,
  type: file.type,
  size: file.size
})));

const uploadResponse = await axiosInstance.post(
  "/Session/AddExerciseFile",
  formData
);

  return uploadResponse.data;
};
