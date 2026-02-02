import { useDaumPostcodePopup } from "react-daum-postcode";
import { backButton } from "../../user-components/back-button";
import { LoginUser } from "../../../../services/zustand";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { address } from "../../../../services/api/address";
import type { Address as DaumPostcodeAddress } from "react-daum-postcode";
import "./postcode.scss";

type AddressForm = {
  fullAddress: string;
  details: string;
  postcode: string;
  city: string;
  area: string;
  street: string;
};

const Postcode = () => {
  const goBack = backButton();
  const { user, updateUser } = LoginUser();
  const navigate = useNavigate();

  const open = useDaumPostcodePopup(
    "//t1.daumcdn.net/mapjsapi/bundle/postcode/prod/postcode.v2.js",
  );

  const handleComplete = (data: DaumPostcodeAddress) => {
    let fullAddress = data.address;
    let extraAddress = "";

    if (data.addressType === "R") {
      if (data.bname) extraAddress += data.bname;
      if (data.buildingName)
        extraAddress += extraAddress
          ? `, ${data.buildingName}`
          : data.buildingName;
    }

    if (extraAddress) {
      fullAddress += ` (${extraAddress})`;
    }

    setValue("fullAddress", fullAddress);
    setValue("postcode", data.zonecode);
    setValue("city", data.sigungu);
    localStorage.setItem("UserCity", data.sigungu);
    setValue("area", data.sido);
    setValue("street", data.roadname || "");
  };

  const handleClick = () => {
    open({ onComplete: handleComplete });
  };

  const {
    register,
    handleSubmit,
    setValue,
    // setError,
    formState: { errors },
  } = useForm<AddressForm>({
    mode: "onChange",
    defaultValues: {
      fullAddress: "",
      details: "",
      postcode: "",
      city: "",
      area: "",
      street: "",
    },
  });

  const onSubmit = async (data: AddressForm) => {
    try {
      const response = await address(
        data.area,
        data.city,
        data.details,
        data.fullAddress,
        0,
        0,
        data.postcode,
        data.area,
        data.street,
        1,
        "",
      );
      // console.log(console.log("DATA:", response?.data));
      localStorage.setItem("addressId", response.data.id);
      updateUser({
        ...user!.user,
        defaultAddress: response.data.id,
      });
      navigate("/user/acc-edit");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="container find-address">
      <header>
        <button onClick={goBack}>
          <img src="/src/assets/icons/arrow-left.svg" alt="" />
        </button>
        <img className="logo" src="/src/assets/icons/logo-color.svg" alt="" />
      </header>
      <h1>Address</h1>
      <form method="POST" onSubmit={handleSubmit(onSubmit)}>
        <div className="input address-box">
          <label>Your Address (for delivery)</label>
          <input
            className="addres-input"
            {...register("fullAddress", {
              minLength: {
                value: 1,
                message: "Address must not be empty",
              },
            })}
            readOnly
            placeholder="Address"
          />
          {errors.fullAddress && (
            <p className="error">{errors.fullAddress.message}</p>
          )}
          <button type="button" className="address-btn" onClick={handleClick}>
            <img src="/src/assets/icons/Search-icon.svg" alt="" />
          </button>
        </div>
        <div className="input detailed-box">
          <label>Detailed Address</label>
          <input
            className="addres-input"
            {...register("details", {
              required: "Detailed Address is required",
              minLength: {
                value: 1,
                message: "Detailed Address must not be empty",
              },
            })}
            placeholder="Apartment, floor, intercom"
          />
          {errors.details && <p className="error">{errors.details.message}</p>}
        </div>
        <button className="save-btn">Save</button>
      </form>
    </div>
  );
};

export default Postcode;
