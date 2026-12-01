import { Meta, StoryObj } from "@storybook/react-vite";
import VideoNew from "../../components/VideoNew/VideoNew";

const meta: Meta<typeof VideoNew> = {
  title: "Components/Media/VideoNew",
  component: VideoNew,
  tags: ["autodocs"],
};

export default meta;

export const Default: StoryObj<typeof VideoNew> = {};
