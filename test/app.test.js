import request from "supertest";
import { expect } from "chai";
import app from "../app.js";

describe('POST /register', () => {
  it('should register a user with valid email', (done) => {
    request(app)
      .post('/register')
      .send({
        name: 'John Doe',
        email: 'john@example.com'
      })
      .expect(200)
      .end((err, res) => {
        if (err) return done(err);
        expect(res.text).to.equal('User registered successfully');
        done();
      });
  });

  it('should return error for invalid email', (done) => {
    request(app)
      .post('/register')
      .send({
        name: 'John Doe',
        email: 'johnexample.com'
      })
      .expect(400)
      .end((err, res) => {
        if (err) return done(err);
        expect(res.text).to.equal('Invalid email address');
        done();
      });
  });
});
