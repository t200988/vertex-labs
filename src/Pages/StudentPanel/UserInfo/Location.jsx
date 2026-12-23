import { useEffect } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  useMapEvents,
  useMap,
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

import {
  MapPin,
  LocateFixed,
  Navigation,
  Save,
  LoaderCircle,
} from "lucide-react";

import useProfileInfo from "../../../hooks/Dashboard/useProfileInfo";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";
import useUpdateProfileInfo from "../../../hooks/Dashboard/useUpdateProfileInfo";
import createProfileFormData from "../../../Utils/profileFormData";
import { useFormik } from "formik";
import * as Yup from "yup";
import { toast } from "sonner";

const defaultIcon = L.icon({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

const MapViewUpdater = ({ latitude, longitude }) => {
  const map = useMap();

  useEffect(() => {
    const lat = Number(latitude);
    const lng = Number(longitude);

    if (
      latitude !== "" &&
      longitude !== "" &&
      Number.isFinite(lat) &&
      Number.isFinite(lng) &&
      lat >= -90 &&
      lat <= 90 &&
      lng >= -180 &&
      lng <= 180
    ) {
      map.flyTo([lat, lng], 15, { duration: 0.7 });
    }
  }, [latitude, longitude, map]);

  return null;
};

const MapClickHandler = ({ onLocationSelect }) => {
  useMapEvents({
    click: ({ latlng }) => {
      onLocationSelect(latlng.lat, latlng.lng);
    },
  });

  return null;
};

const locationValidationSchema = Yup.object({
  fullAddress: Yup.string().trim(),

  latitude: Yup.number()
    .typeError("عرض جغرافیایی باید عدد باشد.")
    .required("عرض جغرافیایی را وارد کنید.")
    .min(-90, "عرض جغرافیایی نمی‌تواند کمتر از 90- باشد.")
    .max(90, "عرض جغرافیایی نمی‌تواند بیشتر از 90 باشد."),

  longitude: Yup.number()
    .typeError("طول جغرافیایی باید عدد باشد.")
    .required("طول جغرافیایی را وارد کنید.")
    .min(-180, "طول جغرافیایی نمی‌تواند کمتر از 180- باشد.")
    .max(180, "طول جغرافیایی نمی‌تواند بیشتر از 180 باشد."),
});

const Location = ({ birthDay }) => {
  const updateProfile = useUpdateProfileInfo();
  const { data } = useProfileInfo();

  const locationFormik = useFormik({
    initialValues: {
      fullAddress: "",
      latitude: "35.6892",
      longitude: "51.3890",
    },

    validationSchema: locationValidationSchema,

    onSubmit: async (values) => {
      const formData = createProfileFormData(
        {
          HomeAddress: values.fullAddress.trim(),
          Latitude: values.latitude,
          Longitude: values.longitude,
        },
        birthDay,
      );

      try {
        await updateProfile.mutateAsync(formData);

        toast.success("آدرس با موفقیت ذخیره شد.", {
          description: "موقعیت مکانی شما به‌روزرسانی شد.",
        });
      } catch (error) {
        console.error(error.response?.data || error.message);

        toast.error("ذخیره آدرس ناموفق بود.", {
          description: "لطفاً دوباره تلاش کنید.",
        });
      }
    },
  });

  useEffect(() => {
    if (data) {
      locationFormik.setValues({
        fullAddress: data.homeAddress ?? "",
        latitude: String(data.latitude ?? "35.6892"),
        longitude: String(data.longitude ?? "51.3890"),
      });
    }
  }, [data]);

  const inputClass =
    "h-[42px] max-sm:h-10 w-full rounded-[13px] max-sm:rounded-xl border border-[#E8E8E8] bg-white px-3 max-sm:px-2.5 text-right text-[14px] max-sm:text-[12px] text-black outline-none transition-all duration-200 placeholder:text-[#929292] hover:border-[#cbd8d5] focus:border-[#008F7A] focus:ring-[3px] focus:ring-[#008F7A]/10";

  const labelClass =
    "mb-2 max-sm:mb-1.5 block text-[13px] max-sm:text-xs font-semibold text-[#333333]";

  const handleMapLocationSelect = async (lat, lng) => {
    locationFormik.setFieldValue("latitude", lat.toFixed(6));
    locationFormik.setFieldValue("longitude", lng.toFixed(6));

    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lng}&accept-language=fa`,
      );

      if (!response.ok) {
        throw new Error("دریافت آدرس ناموفق بود");
      }

      const result = await response.json();

      locationFormik.setFieldValue("fullAddress", result.display_name || "");
    } catch (error) {
      console.error("Reverse Geocoding Error:", error);
      toast.error("دریافت آدرس این موقعیت ناموفق بود.");
    }
  };

  const validLatitude =
    locationFormik.values.latitude.trim() !== "" &&
    Number.isFinite(Number(locationFormik.values.latitude)) &&
    Number(locationFormik.values.latitude) >= -90 &&
    Number(locationFormik.values.latitude) <= 90;

  const validLongitude =
    locationFormik.values.longitude.trim() !== "" &&
    Number.isFinite(Number(locationFormik.values.longitude)) &&
    Number(locationFormik.values.longitude) >= -180 &&
    Number(locationFormik.values.longitude) <= 180;

  const markerPosition = [
    Number(locationFormik.values.latitude),
    Number(locationFormik.values.longitude),
  ];

  const getError = (field) =>
    locationFormik.touched[field] && locationFormik.errors[field];

  return (
    <form
      onSubmit={locationFormik.handleSubmit}
      dir="rtl"
      className="mt-5 max-sm:mt-4 w-full min-w-0 overflow-x-hidden"
    >
      <div className="space-y-5 max-sm:space-y-3.5">
        <div>
          <label htmlFor="fullAddress" className={labelClass}>
            آدرس کامل
          </label>

          <div className="relative">
            <MapPin
              size={16}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#A0AAA7]"
            />

            <input
              id="fullAddress"
              name="fullAddress"
              value={locationFormik.values.fullAddress}
              onChange={locationFormik.handleChange}
              onBlur={locationFormik.handleBlur}
              placeholder="آدرس محل سکونت خود را وارد کنید"
              className={`${inputClass} pr-9`}
            />
          </div>

          {getError("fullAddress") && (
            <p className="mt-1.5 text-[11px] text-red-500">
              {locationFormik.errors.fullAddress}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 gap-x-8 gap-y-4 max-sm:gap-y-3 md:grid-cols-2">
          <div>
            <label htmlFor="longitude" className={labelClass}>
              طول جغرافیایی
            </label>

            <div className="relative">
              <Navigation
                size={15}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#A0AAA7]"
              />

              <input
                id="longitude"
                name="longitude"
                value={locationFormik.values.longitude}
                onChange={locationFormik.handleChange}
                onBlur={locationFormik.handleBlur}
                placeholder="طول جغرافیایی"
                className={`${inputClass} pr-9`}
              />
            </div>

            {getError("longitude") && (
              <p className="mt-1.5 text-[11px] text-red-500">
                {locationFormik.errors.longitude}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="latitude" className={labelClass}>
              عرض جغرافیایی
            </label>

            <div className="relative">
              <LocateFixed
                size={15}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#A0AAA7]"
              />

              <input
                id="latitude"
                name="latitude"
                value={locationFormik.values.latitude}
                onChange={locationFormik.handleChange}
                onBlur={locationFormik.handleBlur}
                placeholder="عرض جغرافیایی"
                className={`${inputClass} pr-9`}
              />
            </div>

            {getError("latitude") && (
              <p className="mt-1.5 text-[11px] text-red-500">
                {locationFormik.errors.latitude}
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="mt-7 max-sm:mt-5 overflow-hidden rounded-[19px] max-sm:rounded-2xl border border-[#E5EAE8] bg-white shadow-[0_4px_16px_rgba(30,60,50,0.045)] transition-shadow duration-300 hover:shadow-[0_6px_20px_rgba(30,60,50,0.075)]">
        <div className="flex h-[48px] max-sm:h-11 items-center justify-between border-b border-[#EEEEEE] px-4 max-sm:px-3">
          <div className="flex items-center gap-2">
            <MapPin size={16} className="text-[#008F7A]" />
            <span className="text-[13px] max-sm:text-xs font-semibold text-[#333333]">
              انتخاب روی نقشه
            </span>
          </div>

          <span className="flex items-center gap-1.5 text-[11px] max-sm:text-[10px] text-[#999999]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#008F7A]" />
            نقشه فعال
          </span>
        </div>

        <div className="h-[220px] max-sm:h-[190px] w-full">
          <MapContainer
            center={markerPosition}
            zoom={12}
            className="h-full w-full"
            scrollWheelZoom={true}
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            <MapViewUpdater
              latitude={locationFormik.values.latitude}
              longitude={locationFormik.values.longitude}
            />

            <MapClickHandler onLocationSelect={handleMapLocationSelect} />

            {validLatitude && validLongitude && (
              <Marker position={markerPosition} icon={defaultIcon} />
            )}
          </MapContainer>
        </div>
      </div>

      <div className="mt-3 flex items-start gap-2 text-[12px] max-sm:text-[10px] leading-6 text-[#858585]">
        <LocateFixed size={14} className="mt-1 shrink-0 text-[#008F7A]" />
        <span>برای انتخاب موقعیت دقیق، روی نقطه دلخواه نقشه کلیک کن.</span>
      </div>

      <div className="mt-6 max-sm:mt-4 flex justify-start pb-2">
        <button
          type="submit"
          disabled={updateProfile.isPending}
          className="group flex h-[42px] max-sm:h-10 max-sm:w-full items-center justify-center gap-2 rounded-[13px] max-sm:rounded-xl bg-[#008F7A] px-5 text-[14px] max-sm:text-xs font-medium text-white shadow-[0_3px_9px_rgba(0,143,122,0.16)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#007866] hover:shadow-[0_5px_14px_rgba(0,143,122,0.22)] active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60 disabled:shadow-none"
        >
          {updateProfile.isPending ? (
            <>
              <LoaderCircle size={16} className="animate-spin" />
              در حال ذخیره...
            </>
          ) : (
            <>
              <Save
                size={16}
                className="transition-transform duration-200 group-hover:scale-110"
              />
              ویرایش اطلاعات
            </>
          )}
        </button>
      </div>
    </form>
  );
};

export default Location;
