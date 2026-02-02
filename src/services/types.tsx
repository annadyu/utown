export type UserRole = "CLIENT" | "RESTAURATEUR" | "ADMIN";

export type Categories = {
  id: number;
  imageUrl: string;
  name: string;
};

export type Dishes = {
  id: number;
  title: string;
  description: string;
  price: number;
  imageUrl: string;
  restaurantId:number;
};

export type FoodListProps = {
  title: string;
  id: string;
  description: string;
  deliveryTime: string;
  imageUrl: string;
  minOrderAmount: string;
};

export type Restaurant = {
  id: number;
  title: string;
  ratings: number;
  phone: string;
  totalRatings: number;
  description: string;
  category: string;
  deliveryTime: string;
  minOrderAmount: string;
  imageUrl: string;
  operatingModes: OperatingMode[];
};

export type OperatingMode = {
  id: number;
  dayOfWeek: number;
  start: string;
  end: string;
  dayOff: boolean;
};

export type EditProfile = {
  fullName: string;
  defaultAddress: string;
  username: string;
};

export type ChangePassForLogined = {
  oldPassword: string;
  newPassword: string;
  confirmPassword: string;
};

export type Notification = {
  id: number;
  title: string;
  text: string;
  date: string;
  time: string;
  isSuccessful: boolean;
  errorMessage: string;
  userId: number;
};

export type AdvancedSearchFilters = {
  category?: string;
  isRecommended?: boolean;
  // sort: "createdAt,desc" | "rating,desc" | "distance,asc";
};

export type CategoryWithDishes = Categories & {
  dishes: Dishes[];
};

export type Cart = {
  id: number;
  deliveryPrice: number;
  sumOrder: number;
  totalDish: number;
  totalSum: number;
  restaurantId:number;
};

export type Address = {
  id:number;
  area: string;
  city: string;
  details: string;
  fullAddress: string;
  latitude: number;
  longitude: number;
  postcode: string;
  state: string;
  street: string;
  typeAddress: number;
  intercomCode: string;
};

export type EstablishmnetListProps = {
  restaurants: FoodListProps[];
};

export type FavouriteResponse = {
  id: number;
  restaurant: FoodListProps;
};

export type NewOrder = {
  fullAddress: string;
  area: string;
  city: string;
  street: string;
  details: string;
  clientPhone: string;
  deliveryTime: string;
  cookingTime: number;
  orderPrice: number;
  deliveryPrice: number;
  totalSum: number;
  payment: string;
  noteForCourier: string;
  restaurantId: number;
  latitude: number;
  longitude: number;
  postcode: string;
  state: string;
  typeAddress: number;
  intercomCode: string;
};


export type Order = {
  restaurantName: string;
  deliveryStatus: string;
  status: string;
  deliveryTime: string;
  cookingTime:string;
} 