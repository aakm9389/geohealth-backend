export default function Clinic(data) {
  return {
    _id: data._id,
    name: data.name || "",
    address: data.address || "",
    phone: data.phone || "",
    neighborhood: data.neighborhood || "",
    location: {
      lat: data.location?.lat ?? 0,
      lng: data.location?.lng ?? 0,
    },
    doctors: data.doctors ?? [],
    photo: data.photo ?? "", // ✅ AJOUT
  };
}
