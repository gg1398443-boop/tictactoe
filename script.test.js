const createPointsPanel = require('./script')


describe('get()', () => {
    ['circle', 'cross'].forEach(type => {
        it(`Running add() once, results in 1 point increase`, () => {
            const pointsPanel = createPointsPanel()
            expect(pointsPanel[type].get()).toBe(0);
        })
        it(`should change points that ${type} has`, () => {
            const pointsPanel = createPointsPanel()
            expect(pointsPanel[type].get()).toBe(0);
        })
    })
})

describe('add()', () => {
    ['circle', 'cross'].forEach(type => {
        it(`Running add() once, results in 1 point increase`, () => {
            const pointsPanel = createPointsPanel()
            pointsPanel[type].add();
            expect(pointsPanel[type].get()).toBe(1);
        })
        it(`should change points that ${type} has`, () => {
            const pointsPanel = createPointsPanel()
            pointsPanel[type].add();
            expect(pointsPanel[type].get()).toBe(1);
        })
    })
})

describe('to_str()', () => {
    it(`gives the right format when running to_str`, () => {
        const pointsPanel = createPointsPanel()
        pointsPanel.circle.add();
        expect(pointsPanel.to_str()).toBe("1-0");
    })
})