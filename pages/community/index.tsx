import useDeviceDetect from "@/libs/hooks/useDeviceDetect";
import { NextPage } from "next";
import { useState } from "react";
import withLayoutBasic from "@/libs/components/layout/LayoutBasic";
import { Stack } from "@mui/material";

const Community: NextPage = () => {
  const device = useDeviceDetect();
  const [title, setTitle] = useState<string>("hello");
  if (device === "mobile") {
    return <Stack>COMMUNITY MOBILE</Stack>;
  }

  return (
    <div style={{ margin: "20px 0" }}>
      <Stack className="container">COMMUNITY</Stack>
    </div>
  );
};

export default withLayoutBasic(Community);
