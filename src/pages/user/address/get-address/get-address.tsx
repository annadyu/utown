import { getAddress } from "../../../../services/api/address";
import { useEffect, useState } from "react";
import { LoginUser } from "../../../../services/zustand";
import type { Address } from "../../../../services/types";

const GetAddress = () => {
  const { user } = LoginUser();
  const [address, setAddress] = useState<Address | null>(null);
  const id = localStorage.getItem("addressId") ?? user?.user.defaultAddress;

  useEffect(() => {
    if (!id) {
      return;
    }
    const address = async () => {
      const addressRes = await getAddress(Number(id));
      setAddress(addressRes.data);
    };
    address();
  }, [id]);

  return <div className="address">{address && <p>{address.fullAddress}</p>}</div>;
};

export default GetAddress;
