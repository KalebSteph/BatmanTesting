const { cryptoHash, toggleBatSignal } = require('./main'); 
describe("Batman API Utility Functions", () => {
    
    test("Crypto Hash Test - Only valid key works", () => {
        expect(cryptoHash("JimGordan")).toBe(true);
        expect(cryptoHash("Joker")).toBe(false);
    });

    test("Toggle Bat-signal Functionality", () => {
        expect(toggleBatSignal("ON")).toBe(true);
        expect(toggleBatSignal("OFF")).toBe(false);
    });
});
