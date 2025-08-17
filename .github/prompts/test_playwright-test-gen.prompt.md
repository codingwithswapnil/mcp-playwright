// .github/prompts/test_playwright-test-gen.prompt.md

import { test, expect } from '@playwright/test';
import { MCP } from 'playwright-mcp-server';

test.describe('E-commerce Application End-to-End Tests', () => {
let mcp: MCP;

    test.beforeAll(async () => {
        mcp = new MCP();
        await mcp.connect();
    });

    test.afterAll(async () => {
        await mcp.disconnect();
    });

    test('Homepage loads and displays product list', async () => {
        await mcp.goto('/');
        // Use MCP to explore homepage structure
        const productList = await mcp.locator('[data-testid="product-list"]').elementHandle();
        expect(productList).not.toBeNull();
        const products = await mcp.locator('[data-testid="product-item"]').all();
        expect(products.length).toBeGreaterThan(0);
    });

    test('Product detail page displays correct information', async () => {
        await mcp.goto('/');
        const firstProduct = await mcp.locator('[data-testid="product-item"]').first();
        await firstProduct.click();
        // Explore product detail structure
        const productTitle = await mcp.locator('[data-testid="product-title"]').textContent();
        expect(productTitle).not.toBe('');
        const addToCartBtn = await mcp.locator('[data-testid="add-to-cart"]').elementHandle();
        expect(addToCartBtn).not.toBeNull();
    });

    test('Add product to cart and verify cart state', async () => {
        await mcp.goto('/');
        const firstProduct = await mcp.locator('[data-testid="product-item"]').first();
        await firstProduct.click();
        await mcp.locator('[data-testid="add-to-cart"]').click();
        // Explore cart structure
        await mcp.goto('/cart');
        const cartItems = await mcp.locator('[data-testid="cart-item"]').all();
        expect(cartItems.length).toBeGreaterThan(0);
    });

    test('Checkout flow completes successfully', async () => {
        await mcp.goto('/cart');
        const checkoutBtn = await mcp.locator('[data-testid="checkout"]').elementHandle();
        expect(checkoutBtn).not.toBeNull();
        await mcp.locator('[data-testid="checkout"]').click();
        // Explore checkout confirmation
        const confirmation = await mcp.locator('[data-testid="order-confirmation"]').elementHandle();
        expect(confirmation).not.toBeNull();
    });

});
