import { useState, useEffect } from "react";
import { Pencil, ChevronDown, Plus, X, Check } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import pinki from "../../../assets/Images/Dashboard/pinki.jpg";
import Location from "./Location";
import SocialNetwork from "./SocialNetwork";
import useProfileInfo from "../../../hooks/Dashboard/useProfileInfo";
import useUpdateProfileInfo from "../../../hooks/Dashboard/useUpdateProfileInfo";
import createProfileFormData from "../../../Utils/profileFormData";
import {
  useAddProfileImage,
  useSelectProfileImage,
  useDeleteProfileImage,
} from "../../../hooks/Dashboard/useProfilePhoto";
import { useFormik } from "formik";
import * as Yup from "yup";
import { toast } from "sonner";

const profileValidationSchema = Yup.object({
  birthDate: Yup.string().required("لطفاً تاریخ تولد را وارد کنید."),
});

const photoValidationSchema = Yup.object({
  photo: Yup.mixed()
    .required("لطفاً یک عکس انتخاب کنید.")
    .test(
      "fileType",
      "فایل انتخاب‌شده باید تصویر باشد.",
      (file) => !file || file.type.startsWith("image/"),
    ),
});

const pageVariants = {
  initial: { opacity: 0, y: 12 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" },
  },
  exit: {
    opacity: 0,
    y: -8,
    transition: { duration: 0.2 },
  },
};

const GeneralInformation = () => {
  const [isPhotoModalOpen, setIsPhotoModalOpen] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState(pinki);
  const [profilePhoto, setProfilePhoto] = useState(pinki);
  const [activeTab, setActiveTab] = useState("info");
  const [selectedPhotoId, setSelectedPhotoId] = useState(null);

  const { data, isLoading, error, refetch } = useProfileInfo();
  const updateProfile = useUpdateProfileInfo();
  const addProfileImage = useAddProfileImage();
  const selectProfileImage = useSelectProfileImage();
  const deleteProfileImage = useDeleteProfileImage();

  const profileFormik = useFormik({
    initialValues: {
      firstName: "",
      lastName: "",
      nationalCode: "",
      gender: "",
      birthDate: "",
      phoneNumber: "",
      aboutMe: "",
    },
    validationSchema: profileValidationSchema,
    onSubmit: (values) => {
      const formData = createProfileFormData(
        {
          FName: values.firstName.trim(),
          LName: values.lastName.trim(),
          NationalCode: values.nationalCode.trim(),
          Gender: values.gender === "male",
          PhoneNumber: values.phoneNumber.trim(),
          UserAbout: values.aboutMe.trim(),
        },
        values.birthDate,
      );

      updateProfile.mutate(formData, {
        onSuccess: () => {
          profileFormik.resetForm({ values });
          toast.success("اطلاعات پروفایل با موفقیت ذخیره شد.");
        },
        onError: (error) => {
          toast.error(
            error.response?.data?.message || "ذخیره اطلاعات ناموفق بود.",
          );
        },
      });
    },
  });

  const photoFormik = useFormik({
    initialValues: { photo: null },
    validationSchema: photoValidationSchema,
    onSubmit: async (values, { resetForm }) => {
      const previousImageIds = new Set(
        (data?.userPicture ?? []).map((photo) => photo.id),
      );

      const formData = new FormData();
      formData.append("formFile", values.photo);

      try {
        await addProfileImage.mutateAsync(formData);

        const refreshedProfile = await refetch();

        const pictures =
          refreshedProfile.data?.userPicture ??
          refreshedProfile.data?.userImage ??
          [];

        const newPicture = pictures.find(
          (photo) => !previousImageIds.has(photo.id),
        );

        if (!newPicture?.id) {
          throw new Error("شناسه عکس جدید پیدا نشد.");
        }

        await selectProfileImage.mutateAsync(newPicture.id);

        await refetch();

        setProfilePhoto(newPicture.puctureAddress);
        setSelectedPhoto(newPicture.puctureAddress);
        setSelectedPhotoId(newPicture.id);

        resetForm();
        setIsPhotoModalOpen(false);

        toast.success("تصویر پروفایل با موفقیت تغییر کرد.");
      } catch (error) {
        console.error(error.response?.data || error.message);
        toast.error("تغییر عکس پروفایل ناموفق بود.");
      }
    },
  });

  useEffect(() => {
    if (data) {
      profileFormik.setValues({
        firstName: data.fName ?? "",
        lastName: data.lName ?? "",
        nationalCode: data.nationalCode ?? "",
        gender:
          data.gender === true ? "male" : data.gender === false ? "female" : "",
        birthDate: data.birthDay ? data.birthDay.split("T")[0] : "",
        phoneNumber: data.phoneNumber ?? "",
        aboutMe: data.userAbout ?? "",
      });
    }
  }, [data]);

  useEffect(() => {
    const savedPhoto = data?.currentPictureAddress;

    const isPhotoAvailable = data?.userPicture?.some(
      (photo) => photo.puctureAddress === savedPhoto,
    );

    if (savedPhoto && isPhotoAvailable) {
      setProfilePhoto(savedPhoto);
      setSelectedPhoto(savedPhoto);
    } else {
      setProfilePhoto(pinki);
      setSelectedPhoto(pinki);
    }
  }, [data]);

  const inputClass =
    "h-[42px] max-sm:h-10 w-full rounded-[13px] border border-[#E8E8E8] bg-white px-3 max-sm:px-3 text-right text-[14px] max-sm:text-[12px] text-black outline-none placeholder:text-[#929292] transition-all duration-300 focus:border-[#008F7A] focus:ring-4 focus:ring-[#008F7A]/[0.07] hover:border-[#008F7A]/40";

  const labelClass =
    "mb-2 max-sm:mb-1.5 block text-[14px] max-sm:text-[12px] font-medium text-black transition-colors";

  const handleDeletePhoto = async (photo) => {
    try {
      const isCurrentPhoto =
        data?.currentPictureAddress === photo.puctureAddress;

      await deleteProfileImage.mutateAsync(photo.id);

      if (isCurrentPhoto) {
        setProfilePhoto(pinki);
        setSelectedPhoto(pinki);
        setSelectedPhotoId(null);
      }

      await refetch();
      toast.success("عکس پروفایل حذف شد.");
    } catch (error) {
      console.error("خطا در حذف عکس:", error);
      toast.error("حذف عکس پروفایل ناموفق بود.");
    }
  };

  const closePhotoModal = () => {
    setSelectedPhoto(profilePhoto);
    setSelectedPhotoId(null);
    photoFormik.resetForm();
    setIsPhotoModalOpen(false);
  };

  const openPhotoModal = () => {
    setSelectedPhoto(profilePhoto);
    setSelectedPhotoId(null);
    photoFormik.resetForm();
    setIsPhotoModalOpen(true);
  };

  if (isLoading) {
    return (
      <section
        dir="rtl"
        className="w-full rounded-[24px] max-sm:rounded-2xl bg-[#F3F4F6] px-6 max-sm:px-3.5 py-4"
      >
        <div className="flex min-h-40 flex-col items-center justify-center gap-4">
          <div className="h-9 w-9 animate-spin rounded-full border-[3px] border-[#008F7A]/20 border-t-[#008F7A]" />
          <p className="text-sm max-sm:text-xs text-[#888888]">
            در حال دریافت اطلاعات پروفایل...
          </p>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section
        dir="rtl"
        className="w-full rounded-[24px] max-sm:rounded-2xl bg-[#F3F4F6] px-6 max-sm:px-3.5 py-4"
      >
        <p className="py-8 text-center text-sm max-sm:text-xs text-red-500">
          دریافت اطلاعات پروفایل ناموفق بود.
        </p>
      </section>
    );
  }

  const tabs = [
    { id: "info", title: "اطلاعات کلی" },
    { id: "location", title: "موقعیت مکانی" },
    { id: "social", title: "شبکه اجتماعی" },
  ];

  return (
    <motion.section
      dir="rtl"
      initial="initial"
      animate="animate"
      variants={pageVariants}
      className="relative w-full min-w-0 overflow-hidden rounded-[24px] max-sm:rounded-2xl bg-[#F3F4F6] px-6 max-sm:px-3.5 py-4 max-sm:py-3"
    >
      <div className="pointer-events-none absolute -left-20 -top-20 h-52 w-52 rounded-full bg-[#008F7A]/[0.035] blur-3xl" />

      <div className="relative flex justify-start">
        <div className="grid w-full max-w-[390px] grid-cols-3 gap-2 max-sm:gap-1.5">
          {tabs.map((tab) => (
            <motion.button
              key={tab.id}
              type="button"
              whileTap={{ scale: 0.96 }}
              onClick={() => setActiveTab(tab.id)}
              className={`relative flex h-[37px] max-sm:h-9 items-center justify-center whitespace-nowrap rounded-[14px] max-sm:rounded-xl cursor-pointer border px-3 max-sm:px-1 text-[13px] max-sm:text-[10px] transition-all duration-300 ${
                activeTab === tab.id
                  ? "border-[#008F7A] bg-[#008F7A]/[0.055] text-[#008F7A] shadow-[0_3px_10px_rgba(0,143,122,0.07)]"
                  : "border-[#A5A5A5] bg-white/30 text-[#929292] hover:border-[#008F7A]/60 hover:text-[#008F7A]"
              }`}
            >
              {activeTab === tab.id && (
                <motion.span
                  layoutId="profile-tab-indicator"
                  className="absolute bottom-0 left-3 right-3 h-[2px] rounded-full bg-[#008F7A]"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
              {tab.title}
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {activeTab === "info" && (
          <motion.div
            key="info"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            <div className="mt-3 max-sm:mt-4 flex justify-center">
              <motion.div
                whileHover={{ scale: 1.035 }}
                className="group relative"
              >
                <div className="absolute -inset-1 rounded-full bg-[#008F7A]/10 opacity-0 blur-md transition-opacity duration-300 group-hover:opacity-100" />

                <img
                  src={profilePhoto}
                  alt="تصویر پروفایل"
                  className="relative h-[110px] max-sm:h-[88px] w-[110px] max-sm:w-[88px] rounded-full border-[3px] border-white object-cover shadow-[0_5px_18px_rgba(0,0,0,0.10)]"
                />

                <motion.button
                  type="button"
                  whileHover={{ scale: 1.12, rotate: -8 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={openPhotoModal}
                  aria-label="ویرایش تصویر پروفایل"
                  className="absolute bottom-[-3px] left-[-3px] flex h-8 max-sm:h-7 w-8 max-sm:w-7 items-center justify-center rounded-full border-2 border-white bg-[#EEEEEE] text-[#888888] shadow-md transition-colors hover:bg-[#008F7A] hover:text-white"
                >
                  <Pencil size={14} />
                </motion.button>
              </motion.div>
            </div>

            <form
              onSubmit={profileFormik.handleSubmit}
              className="relative mt-5 max-sm:mt-4 grid grid-cols-1 gap-x-9 gap-y-4 max-sm:gap-y-3 md:grid-cols-2"
            >
              {[
                {
                  id: "firstName",
                  label: "نام",
                  placeholder: "نام خود را وارد کنید",
                  type: "text",
                },
                {
                  id: "lastName",
                  label: "نام خانوادگی",
                  placeholder: "نام خانوادگی خود را وارد کنید",
                  type: "text",
                },
                {
                  id: "nationalCode",
                  label: "کد ملی",
                  placeholder: "کد ملی 10 رقمی را وارد کنید",
                  type: "text",
                },
              ].map((field, index) => (
                <motion.div
                  key={field.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 * index, duration: 0.35 }}
                >
                  <label htmlFor={field.id} className={labelClass}>
                    {field.label}
                  </label>
                  <input
                    id={field.id}
                    name={field.id}
                    type={field.type}
                    inputMode={
                      field.id === "nationalCode" ? "numeric" : undefined
                    }
                    maxLength={field.id === "nationalCode" ? 10 : undefined}
                    placeholder={field.placeholder}
                    value={profileFormik.values[field.id]}
                    onChange={profileFormik.handleChange}
                    className={inputClass}
                  />
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.18 }}
              >
                <label htmlFor="gender" className={labelClass}>
                  جنسیت
                </label>
                <div className="relative">
                  <select
                    id="gender"
                    name="gender"
                    value={profileFormik.values.gender}
                    onChange={profileFormik.handleChange}
                    className={`${inputClass} cursor-pointer appearance-none`}
                  >
                    <option value="" disabled>
                      انتخاب کنید
                    </option>
                    <option value="male">مرد</option>
                    <option value="female">زن</option>
                  </select>

                  <ChevronDown
                    size={16}
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#888888]"
                  />
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.24 }}
              >
                <label htmlFor="birthDate" className={labelClass}>
                  تاریخ تولد
                </label>
                <input
                  id="birthDate"
                  name="birthDate"
                  type="date"
                  value={profileFormik.values.birthDate}
                  onChange={profileFormik.handleChange}
                  onBlur={profileFormik.handleBlur}
                  className={inputClass}
                />

                {(profileFormik.touched.birthDate ||
                  profileFormik.submitCount > 0) &&
                  profileFormik.errors.birthDate && (
                    <motion.p
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-1 text-xs text-red-500"
                    >
                      {profileFormik.errors.birthDate}
                    </motion.p>
                  )}
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <label htmlFor="phoneNumber" className={labelClass}>
                  شماره تلفن
                </label>
                <input
                  id="phoneNumber"
                  name="phoneNumber"
                  type="tel"
                  placeholder="شماره تلفن خود را وارد کنید"
                  value={profileFormik.values.phoneNumber}
                  onChange={profileFormik.handleChange}
                  className={inputClass}
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.36 }}
              >
                <label htmlFor="aboutMe" className={labelClass}>
                  درباره من
                </label>
                <textarea
                  id="aboutMe"
                  name="aboutMe"
                  rows={1}
                  placeholder="توضیحات بیشتر راجع به خود وارد کنید"
                  value={profileFormik.values.aboutMe}
                  onChange={profileFormik.handleChange}
                  className={`${inputClass} resize-none py-[10px]`}
                />
              </motion.div>

              <div className="relative flex items-end justify-start">
                <motion.button
                  type="submit"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  disabled={updateProfile.isPending}
                  className="mr-0 md:mr-85 h-[38px] max-sm:h-10 max-sm:w-full rounded-[11px] bg-[#008F7A] px-4 text-[13px] max-sm:text-xs text-white shadow-[0_3px_9px_rgba(0,143,122,0.14)] transition-all duration-200 hover:bg-[#007866] hover:shadow-[0_5px_13px_rgba(0,143,122,0.2)] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {updateProfile.isPending ? (
                    <span className="flex items-center justify-center gap-2">
                      <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                      در حال ذخیره...
                    </span>
                  ) : (
                    "ویرایش اطلاعات"
                  )}
                </motion.button>
              </div>
            </form>
          </motion.div>
        )}

        {activeTab === "location" && (
          <motion.div
            key="location"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="relative"
          >
            <Location birthDay={profileFormik.values.birthDate} />
          </motion.div>
        )}

        {activeTab === "social" && (
          <motion.div
            key="social"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="relative"
          >
            <SocialNetwork birthDay={profileFormik.values.birthDate} />
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isPhotoModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-3 sm:p-4 backdrop-blur-[3px]"
            onClick={closePhotoModal}
          >
            <motion.div
              dir="ltr"
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ type: "spring", stiffness: 300, damping: 26 }}
              className="relative max-h-[90dvh] w-full max-w-[716px] overflow-y-auto rounded-[18px] max-sm:rounded-2xl border border-white/70 bg-white px-6 max-sm:px-3.5 pb-5 pt-6 max-sm:pt-12 shadow-[0_25px_80px_rgba(0,0,0,0.2)]"
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                onClick={closePhotoModal}
                aria-label="بستن"
                className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 text-gray-500 transition hover:rotate-90 hover:bg-red-50 hover:text-red-500"
              >
                <X size={17} />
              </button>

              <div className="flex justify-center">
                <motion.div
                  key={selectedPhoto}
                  initial={{ opacity: 0.5, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.25 }}
                  className="relative"
                >
                  <img
                    className="h-[185px] max-sm:h-[135px] w-[185px] max-sm:w-[135px] rounded-[20px] max-sm:rounded-2xl border-4 border-white object-cover shadow-[0_7px_25px_rgba(0,0,0,0.13)]"
                    src={selectedPhoto}
                    alt="پیش‌نمایش عکس پروفایل"
                  />
                  <span className="absolute bottom-2 right-2 flex h-7 w-7 items-center justify-center rounded-full bg-[#008F7A] text-white shadow-md">
                    <Check size={15} />
                  </span>
                </motion.div>
              </div>

              <div className="mt-6 max-sm:mt-4 flex flex-wrap items-center justify-center gap-4 max-sm:gap-3">
                <label
                  className="group flex h-[68px] max-sm:h-[58px] w-[68px] max-sm:w-[58px] cursor-pointer items-center justify-center rounded-[14px] border border-dashed border-[#CFCFCF] bg-[#F9FAFA] text-[#A5A5A5] transition-all duration-300 hover:border-[#008F7A] hover:bg-[#008F7A]/[0.05] hover:text-[#008F7A]"
                  title="افزودن عکس"
                >
                  <Plus
                    size={32}
                    strokeWidth={2}
                    className="transition-transform duration-300 group-hover:rotate-90"
                  />
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(event) => {
                      const file = event.target.files?.[0];

                      if (file) {
                        const imageUrl = URL.createObjectURL(file);
                        photoFormik.setFieldValue("photo", file);
                        setSelectedPhoto(imageUrl);
                        setSelectedPhotoId(null);
                      }

                      event.target.value = "";
                    }}
                  />
                </label>

                <button
                  type="button"
                  onClick={() => {
                    setSelectedPhoto(pinki);
                    setSelectedPhotoId(null);
                    photoFormik.setFieldValue("photo", null);
                    photoFormik.setFieldTouched("photo", false);
                  }}
                  className={`h-[68px] max-sm:h-[58px] w-[68px] max-sm:w-[58px] overflow-hidden rounded-[14px] border-[3px] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${
                    selectedPhoto === pinki
                      ? "border-[#008F7A] shadow-[0_0_0_3px_rgba(0,143,122,0.12)]"
                      : "border-transparent"
                  }`}
                >
                  <img
                    src={pinki}
                    alt="عکس پیش‌فرض"
                    className="h-full w-full object-cover"
                  />
                </button>

                {data?.userPicture?.map((photo, index) => (
                  <motion.div
                    key={photo.id}
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="relative h-[68px] max-sm:h-[58px] w-[68px] max-sm:w-[58px]"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedPhoto(photo.puctureAddress);
                        setSelectedPhotoId(photo.id);
                        photoFormik.resetForm();
                      }}
                      className={`h-full w-full overflow-hidden rounded-[14px] border-[3px] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${
                        selectedPhoto === photo.puctureAddress
                          ? "border-[#008F7A] shadow-[0_0_0_3px_rgba(0,143,122,0.12)]"
                          : "border-transparent"
                      }`}
                    >
                      <img
                        src={photo.puctureAddress}
                        alt={`عکس انتخابی ${index + 1}`}
                        className="h-full w-full object-cover"
                      />
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDeletePhoto(photo)}
                      disabled={deleteProfileImage.isPending}
                      className="absolute -right-2 -top-2 z-10 flex h-6 w-6 items-center justify-center rounded-full bg-red-500 text-white shadow-md transition hover:scale-110 hover:bg-red-600 disabled:opacity-50"
                    >
                      <X size={13} />
                    </button>
                  </motion.div>
                ))}
              </div>

              {photoFormik.submitCount > 0 && photoFormik.errors.photo && (
                <p className="mt-3 text-center text-xs text-red-500">
                  {photoFormik.errors.photo}
                </p>
              )}

              <div className="mt-6 max-sm:mt-4 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={closePhotoModal}
                  className="h-[38px] max-sm:h-10 rounded-[13px] border border-[#AAAAAA] px-4 max-sm:px-3 text-[12px] text-[#888888] transition-all duration-300 hover:border-red-300 hover:bg-red-50 hover:text-red-500"
                >
                  انصراف
                </button>

                <motion.button
                  type="button"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={async () => {
                    if (photoFormik.values.photo) {
                      photoFormik.handleSubmit();
                      return;
                    }

                    if (selectedPhotoId) {
                      try {
                        await selectProfileImage.mutateAsync(selectedPhotoId);
                        await refetch();

                        setProfilePhoto(selectedPhoto);
                        setSelectedPhoto(selectedPhoto);
                        setIsPhotoModalOpen(false);

                        toast.success("تصویر پروفایل با موفقیت تغییر کرد.");
                      } catch (error) {
                        console.error(
                          "خطای انتخاب عکس:",
                          error.response?.data || error,
                        );
                        toast.error("انتخاب تصویر پروفایل ناموفق بود.");
                      }

                      return;
                    }

                    if (selectedPhoto === pinki) {
                      toast.error("انتخاب عکس پیش‌فرض هنوز API ندارد.");
                    }
                  }}
                  disabled={
                    addProfileImage.isPending || selectProfileImage.isPending
                  }
                  className="flex h-[38px] max-sm:h-10 items-center gap-2 rounded-[13px] bg-[#008F7A] px-5 max-sm:px-4 text-[12px] text-white shadow-[0_4px_12px_rgba(0,143,122,0.18)] transition-all duration-300 hover:bg-[#007866] hover:shadow-[0_7px_18px_rgba(0,143,122,0.25)] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {addProfileImage.isPending || selectProfileImage.isPending ? (
                    <>
                      <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                      در حال ثبت...
                    </>
                  ) : (
                    <>
                      <Check size={15} />
                      تأیید عکس
                    </>
                  )}
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
};

export default GeneralInformation;
