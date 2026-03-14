import React from "react";
import logo from "@/assets/logo.jpg";

type Props = {};

const Logo = (props: Props) => {
  return (
    <img
      src="http://93.188.167.72/balance-admin/logo.jpg"
      alt="iChat Logo"
      width={150}
      className="rounded-lg"
      style={{ border: "1px solid white" }}
    />
  );
};

export default Logo;
