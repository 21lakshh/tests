import { describe, it, expect } from "vitest";
import { app } from "../index";
import request from "supertest";

// use supertest to test on http endpoints

describe("Tests the sum function", () => {
    it("should return the sum of two numbers", async () => {
        const response = await request(app)
            .post("/sum")
            .send({ a: 5, b: 7 })
            .set('Accept', 'application/json');
        
        expect(response.status).toBe(200);
        expect(response.body.sum).toBe(12);
    });

    it("should return error for numbers greater than 10000", async () => {
        const response = await request(app)
            .post("/sum")
            .send({ a: 15000, b: 7 })
            .set('Accept', 'application/json');
        
        expect(response.status).toBe(422);
        expect(response.body.message).toBe("Sorry we dont accept big numbers");
    });
})

describe("Testing the multiply function", () => {
    it("should return the product of two positive numbers", async () => {
        const response = await request(app)
        .post('/multiply')
        .send({ a: 4, b: 6 })
        .set('Accept', 'application/json');

        expect(response.status).toBe(200);
        expect(response.body.product).toBe(24);
    })
})