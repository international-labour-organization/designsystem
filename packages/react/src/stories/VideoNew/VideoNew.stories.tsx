import { Meta, StoryObj } from "@storybook/react-vite";
import VideoNew from "../../components/VideoNew/VideoNew";
import * as videoNewArgs from "../../components/VideoNew/VideoNew.args";

const meta: Meta<typeof VideoNew> = {
  title: "Components/Media/VideoNew",
  component: VideoNew,
  tags: ["autodocs"],
  argTypes: {
    type: {
      control: "select",
      options: ["file", "hls", "youtube"],
    },
    theme: {
      control: "select",
      options: ["light", "dark"],
    },
    lang: {
      control: "text",
    },
  },
};

export default meta;

type Story = StoryObj<typeof VideoNew>;

export const VideoFileMedia: Story = {
  name: "Media file",
  args: videoNewArgs.videofile,
};

export const VideoFileWithCaptions: Story = {
  name: "Media with captions",
  args: videoNewArgs.videofileWithCaptions,
};

export const HLS: Story = {
  name: "HLS",
  args: videoNewArgs.hls,
};

export const YouTube: Story = {
  name: "YouTube",
  args: videoNewArgs.youtube,
};
