import useDeviceDetect from "@/libs/hooks/useDeviceDetect";
import { NextPage } from "next";
import { useState } from "react";
import withLayoutBasic from "@/libs/components/layout/LayoutBasic";
import { Stack } from "@mui/material";

const AgenList: NextPage = () => {
  const device = useDeviceDetect();
  const [title, setTitle] = useState<string>("hello");
  if (device === "mobile") {
    return <Stack>AGENTS MOBILE</Stack>;
  }

  return (
    <div style={{ margin: "20px 0" }}>
      <Stack className="container">AGENTS LIST</Stack>
    </div>
  );
};

export default withLayoutBasic(AgenList);
