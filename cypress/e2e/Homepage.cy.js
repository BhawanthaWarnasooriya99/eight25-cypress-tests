describe("Home page websites tests", () => {

    beforeEach(function() {
        if(this.currentTest.title.includes("Verify hamburger icon visible in mobile view")) {
            cy.viewport(375, 667); // mobile viewport
        }
        else{
            cy.viewport(1000, 600); // desktop  viewport
        }

        cy.visit("https://www.eight25media.com/");
    })

    it("Verify visit homepage and check title", () => {
        cy.title().should("include", "eight25");
    });

    it("Verify navigate to work page loads and contains the text Our Work", () => {
        // Close cookie popup if it exists
        //cy.contains("Accept All").click({ force: true });
        cy.get(".navbar-toggler").click();
        cy.contains("Work").click();
        cy.url().should("include", "/eight25-work")
        cy.contains("Our Work").should("be.visible")
    });

    it("Verify Form intercation test", () => {
        cy.contains("Contact Us").click();
        cy.url().should("include", "/lets-talk");
        cy.get('#your-name').type("Test User");
        cy.get('#your-email').type("testuser@example.com");
        cy.get("textarea[name='your-message']").type("This is a test message");

        // Assert the fields contain the entered values
        cy.get('#your-name').should("have.value", "Test User");
        cy.get('#your-email').should("have.value", "testuser@example.com");
        cy.get("textarea[name='your-message']").should("have.value", "This is a test message");
        
        
        //cy.get('#btn').click();  
     });

     it("Verify hamburger icon visible in mobile view", () => {
        cy.get('.navbar-toggler').should('be.visible');
     });

});