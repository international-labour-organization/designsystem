import fixture from "../../fixtures/video.json";

describe("Video", () => {
  it("renders, plays and pauses a video file", () => {
    cy.visitPreview("video", fixture.file);
    cy.get(".ilo--video").as("video");

    // Render
    cy.get("@video").within(() => {
      cy.get("video-player")
        .should("have.attr", "poster", fixture.file.poster.src)
        .and("be.visible");
      cy.get("video").should("have.attr", "src", fixture.file.src);
      cy.get("youtube-video").should("not.exist");
      cy.get(".ilo--video--caption").should(
        "contain.text",
        fixture.file.caption
      );
    });

    // Loaded, showing its duration and the start controls
    cy.get("@video").find(".ilo--video--duration").contains("0:08");
    cy.get("@video").find(".ilo--video--controls-start").should("be.visible");
    cy.get("@video").find(".ilo--video--controls-bar").should("not.be.visible");

    // Play
    cy.get("@video").find(".ilo--video--button__large").click();
    cy.get("@video")
      .find("video")
      .should(($video) => {
        expect($video[0].paused).to.equal(false);
        expect($video[0].currentTime).to.be.greaterThan(0);
      });
    // Is control bar visible?
    cy.get("@video")
      .find(".ilo--video--controls")
      .should("have.attr", "data-started");
    cy.get("@video")
      .find(".ilo--video--controls-start")
      .should("not.be.visible");

    // Pause
    cy.get("@video").find(".ilo--video--button__play").click({ force: true });
    cy.get("@video")
      .find("video")
      .should(($video) => {
        expect($video[0].paused).to.equal(true);
      });
  });

  it("renders, plays and pauses a YouTube video", () => {
    cy.visitPreview("video", fixture.youtube);
    cy.get(".ilo--video").as("video");

    // Render
    cy.get("@video").within(() => {
      cy.get("video-player")
        .should("have.attr", "poster", fixture.youtube.poster.src)
        .and("be.visible");
      cy.get("video").should("not.exist");
      cy.get("youtube-video").should("have.attr", "src", fixture.youtube.src);
      cy.get("youtube-video")
        .shadow()
        .find("iframe")
        .should("have.attr", "src")
        .and("match", /^https:\/\/www\.youtube(-nocookie)?\.com\/embed\//)
        .and("include", "X72_A4_6zjU");
      cy.get(".ilo--video--caption").should(
        "contain.text",
        fixture.youtube.caption
      );
    });

    // Loaded, showing its duration and the start controls
    cy.get("@video").find(".ilo--video--duration").contains("3:47");
    cy.get("@video").find(".ilo--video--controls-start").should("be.visible");
    cy.get("@video").find(".ilo--video--controls-bar").should("not.be.visible");

    // Play
    cy.get("@video").find(".ilo--video--button__large").click();
    cy.get("@video")
      .find("youtube-video")
      .should(($el) => {
        expect($el[0].paused).to.equal(false);
        expect($el[0].currentTime).to.be.greaterThan(0);
      });
    cy.get("@video")
      .find(".ilo--video--controls")
      .should("have.attr", "data-started");

    // Pause
    cy.get("@video").find(".ilo--video--button__play").click({ force: true });
    cy.get("@video")
      .find("youtube-video")
      .should(($el) => {
        expect($el[0].paused).to.equal(true);
      });
  });
});
