import { Meta, StoryObj } from "@storybook/react-vite";
import { Notification, NotificationProps } from "../../components/Notification";

const meta: Meta<typeof Notification> = {
  title: "Components/Feedback/Notification",
  tags: ["autodocs"],
  component: Notification,
  argTypes: {
    type: {
      options: ["error", "info", "success", "warning"],
      control: { type: "select" },
    },
    placement: {
      options: ["dialog", "inline"],
      control: { type: "select" },
    },
  },
  parameters: {
    docs: {
      description: {
        component: `The Notification component presents a dismissible alert. It can appear as an inline alert, which appears in the normal flow of the document, or it can appear as a dialog, highest in the document's z-index.`,
      },
    },
  },
};

export const Default: StoryObj<NotificationProps> = {
  args: {
    headline: "With CTA",
    messages: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    type: "info",
    placement: "inline",
    closelabel: "Close",
    timestamp: {
      human: "7 December 2022",
      unix: "1716393600",
    },
    cta: {
      label: "Optional CTA",
      url: "http://www.google.com",
    },
  },
  name: "Default",
};

export const MultipleMessages: StoryObj<NotificationProps> = {
  args: {
    headline: "Error",
    messages: [
      "The email address is required.",
      "The password must be at least 12 characters.",
      "The passwords do not match.",
    ],
    type: "error",
    placement: "inline",
    closelabel: "Close",
  },
  name: "Multiple Messages",
};

export default meta;
