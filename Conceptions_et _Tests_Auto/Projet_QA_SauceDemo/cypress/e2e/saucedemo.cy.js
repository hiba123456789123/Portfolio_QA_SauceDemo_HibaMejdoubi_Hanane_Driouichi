/// <reference types="cypress" />

describe('Projet SauceDemo - Parcours Client Complet', () => {

    // On définit les données de test (Livrable 5)
    const user = "standard_user";
    const pass = "secret_sauce";

    it('Devrait valider le flux complet selon la DoD', () => {
        // --- PHASE 1 : AUTHENTIFICATION ---
        cy.visit('https://www.saucedemo.com/');
        cy.get('[data-test="username"]').type(user);
        cy.get('[data-test="password"]').type(pass);
        cy.get('[data-test="login-button"]').click();
        
        // Assertion DoD : Vérifier qu'on est connecté
        cy.url().should('include', '/inventory.html');

        // --- PHASE 2 : CATALOGUE ET PANIER ---
        // Ajouter le premier produit
        cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
        
        // Assertion DoD : Le badge du panier doit afficher 1
        cy.get('.shopping_cart_badge').should('have.text', '1');

        // Aller au panier
        cy.get('.shopping_cart_link').click();
        cy.get('[data-test="checkout"]').click();

        // --- PHASE 3 : CHECKOUT (Livraison) ---
        cy.get('[data-test="firstName"]').type('Jean');
        cy.get('[data-test="lastName"]').type('Testeur');
        cy.get('[data-test="postalCode"]').type('75000');
        cy.get('[data-test="continue"]').click();

        // --- PHASE 4 : FINITION ET VALIDATION ---
        cy.get('[data-test="finish"]').click();

        // ASSERTION FINALE (Critère de succès du Plan QA)
        cy.get('.complete-header').should('have.text', 'Thank you for your order!');
        cy.url().should('include', 'checkout-complete.html');
    });
});