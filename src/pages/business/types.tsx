export type RestaurantOwner = {
  title: string;
  isActive: boolean;
  id: number;
};

export type WorkingHours = {
  id: number;
  dayOfWeek: number;
  start: string;
  end: string;
  dayOff: boolean;
};

export type OrdersList = {
    id:number;
    number:string;
    status:string;
    deliveryStatus:string;
    fullAddress:string;
    deliveryTime:string;
    orderPrice:number;
    deliveryPrice:number;
    totalSum:number;
    payment:string
}