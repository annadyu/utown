import http from "./http";

export const address = (
  area: string,
  city: string,
  details: string,
  fullAddress: string,
  latitude: number,
  longitude: number,
  postcode: string,
  statev: string,
  street: string,
  typeAddress: number,
  intercomCode: string
) => {
  return http.post(`/api/addresses`, {
    area,
    city,
    details,
    fullAddress,
    latitude,
    longitude,
    postcode,
    statev,
    street,
    typeAddress,
    intercomCode,
  });
};

export const getAddress = (id:number) => {
  return http.get(`/api/addresses/${id}`)
}