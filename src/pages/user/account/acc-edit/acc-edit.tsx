import "./acc-edit.scss";
import { LoginUser } from "../../../../services/zustand";
import type { Address } from "../../../../services/types";
import { getAddress } from "../../../../services/api/address";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { phoneFormat } from "../../user-components/check-phone";
import { backButton } from "../../user-components/back-button";
import { NavLink } from "react-router-dom";
import { checkUsername } from "../../../../services/api/auth.api";
import { editProfile } from "../../../../services/api/auth.api";
import axios from "axios";
import type { EditProfile } from "../../../../services/types";

const AccountEdit = () => {
  const goBack = backButton();
  const { user, updateUser } = LoginUser();
  const originalUsername = user?.user.username;
  // const addressId = Number(localStorage.getItem("addressId"));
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

  //  if(!address) return

  const {
    register,
    handleSubmit,
    setValue,
    setError,
    formState: { errors },
  } = useForm<EditProfile>({
    mode: "onChange",
    defaultValues: {
      fullName: user?.user.fullName || "",
      username: user?.user.username || "",
      defaultAddress: address?.fullAddress ? String(address?.fullAddress) : "",
    },
  });

  useEffect(() => {
    if (address?.fullAddress) {
      setValue("defaultAddress", address.fullAddress);
    }
  }, [address, setValue]);

  const onSubmit = async (data: EditProfile) => {
    const { username, fullName } = data;

    if (!address?.id) {
      console.error("Address ID is missing");
      return;
    }
    try {
      if (username !== originalUsername) {
        const response = await checkUsername(username);

        if (!response.data.available) {
          setError("username", {
            type: "manual",
            message: "This phone number is already in use",
          });
          return;
        }
      }

      const res = await editProfile(fullName, address.id);
      console.log(res.data);

      updateUser({
        ...user!.user,
        fullName,
      });
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        console.log("DATA:", error.response?.data);

        const message =
          error.response?.data?.message || "Invalid Name or Address";

        setError("username", {
          type: "manual",
          message,
        });
      } else {
        console.log(error);
      }
    }
  };

  return (
    <div className="container acc-edit">
      <header className="">
        <button onClick={goBack}>
          <img src="/src/assets/icons/arrow-left.svg" alt="" />
        </button>
        <img className="logo" src="/src/assets/icons/logo-color.svg" alt="" />
      </header>
      <form method="POST" onSubmit={handleSubmit(onSubmit)}>
        <h1>Personal Information</h1>
        <div className="inputs-box">
          <div className="input name-box">
            <label>Your Name</label>
            <input
              {...register("fullName", {
                required: "Name is required",
                minLength: {
                  value: 1,
                  message: "Name must not be empty",
                },
              })}
              placeholder="Name"
            />
            {errors.fullName && (
              <p className="error">{errors.fullName.message}</p>
            )}
          </div>
          <div className="input username-box">
            <label>Your Phone Number</label>
            <input
              {...register("username", {
                required: "number is required",
                pattern: {
                  value: /^010-\d{4}-\d{4}$/,
                  message: "Phone number must be 010-XXXX-XXXX",
                },
                onChange: (e) => {
                  const formatted = phoneFormat(e.target.value);
                  setValue("username", formatted, { shouldValidate: true });
                },
              })}
              placeholder="Phone Number"
            />
            {errors.username && (
              <p className="error">{errors.username.message}</p>
            )}
          </div>
          <div className="input address-box">
            <label>Your Address (for delivery)</label>
            <input
              className="addres-input"
              {...register("defaultAddress", {
                minLength: {
                  value: 1,
                  message: "Address must not be empty",
                },
              })}
              placeholder="Address"
            />
            {errors.defaultAddress && (
              <p className="error">{errors.defaultAddress.message}</p>
            )}
            <NavLink to="/user/address" className="address-btn">
              <img src="/src/assets/icons/arrow-right.svg" alt="" />
            </NavLink>
          </div>
        </div>
        <button className="login-btn">Save</button>
      </form>
    </div>
  );
};

export default AccountEdit;
