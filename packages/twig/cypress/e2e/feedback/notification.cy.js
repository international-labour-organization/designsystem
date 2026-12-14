describe("notification", () => {
  beforeEach(() => {
    cy.visit("/admin/appearance/ui/patterns/notification");
    cy.getPreview("notification").first().as("notificationSection");
  });

  it("renders the notification correctly", () => {
    cy.get("@notificationSection").within(() => {
      cy.contains("With CTA");
      cy.contains("Lorem ipsum dolor sit amet, consectetur adipiscing elit");
      cy.contains("Dec 7, 2022");
      cy.contains("Optional CTA");
      cy.get(".ilo--notification--close").should("exist");
    });
  });

  it("should close the notifiction when the close button is clicked", () => {
    cy.get("@notificationSection").within(() => {
      cy.get(".ilo--notification").should("exist");
      cy.get(".ilo--notification--close").click();
      cy.get(".ilo--notification").should("not.exist");
    });
  });
});

describe("notification messages", () => {
  const messages = [
    "The email address is required.",
    "The password must be at least 12 characters.",
    "The passwords do not match.",
  ];

  it("renders several messages as a list", () => {
    cy.visitPreview("notification", { headline: "Error", message: messages });
    cy.get(".ilo--notification--copy").should("not.exist");
    cy.get(".ilo--notification--messages .ilo--notification--message")
      .should("have.length", messages.length)
      .each(($item, index) => {
        cy.wrap($item).should("have.text", messages[index]);
      });
  });

  it("renders a single message as a paragraph", () => {
    cy.visitPreview("notification", {
      headline: "Error",
      message: messages[0],
    });
    cy.get(".ilo--notification--copy").should("have.text", messages[0]);
    cy.get(".ilo--notification--messages").should("not.exist");
  });

  it("renders a list of one message as a paragraph", () => {
    cy.visitPreview("notification", {
      headline: "Error",
      message: [messages[0]],
    });
    cy.get(".ilo--notification--copy").should("have.text", messages[0]);
    cy.get(".ilo--notification--messages").should("not.exist");
  });
});
