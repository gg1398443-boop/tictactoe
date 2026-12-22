describe('HELPER FUNCTION: values exists in array?', () => {
    const isArrayEqual = require('./script').isArrayEqual

    it('returns true if a value exists', () => {
        expect(isArrayEqual([[1, 1], [1, 2], [3, 3]], [3, 3])).toBe(true);
    })
    it('returns true if a value exists', () => {
        expect(isArrayEqual([[1, 2, 1], [1, 1, 1], [3]], [3])).toBe(true);
    })
    it('returns true if a value exists', () => {
        expect(isArrayEqual([[1, 2, 1], [1, 1, 1], [33]], [1, 1, 1])).toBe(true);
    })

    it('returns false if a value does not exist', () => {
        expect(isArrayEqual([[1, 1], [2], [3]], [11])).toBe(false);
    })
    it('returns false if a value does not exist', () => {
        expect(isArrayEqual([[1, 1], [2], [3]], [1])).toBe(false);
    })
    it('returns false if a value does not exist', () => {
        expect(isArrayEqual([[1, 1], [2], [3]], [[2], [3]])).toBe(false);
    })
})

describe('HELPER FUNCTION: hasLocation', () => {
    const hasLocation = require('./script').hasLocation

    it('returns true if there is a location', () => {
        expect(hasLocation(
            {
                "player_a": [[0, 0], [0, 1], [1, 1]],
                "player_b": [[2, 2], [2, 1], [2, 1]],
                "player_c": [[2, 3], [2, 3], [3, 1]],
            },
            [1, 1]
        )).toBe(true)
    })

    it('returns false if there is no location', () => {
        expect(hasLocation(
            {
                "player_a": [[0, 0], [0, 1], [1, 1]],
                "player_b": [[2, 2], [2, 1], [2, 1]],
                "player_c": [[2, 3], [2, 3], [3, 1]],
            },
            [6, 6]
        )).toBe(false)
    })
})

describe('points panel', () => {
    const createPointsPanel = require('./script').createPointsPanel

    describe('get()', () => {
        ['circle', 'cross'].forEach(type => {
            it(`Running add() once, results in 1 point increase`, () => {
                const pointsPanel = createPointsPanel(['circle', 'cross'])
                expect(pointsPanel[type].get()).toBe(0);
            })
            it(`should change points that ${type} has`, () => {
                const pointsPanel = createPointsPanel(['circle', 'cross'])
                expect(pointsPanel[type].get()).toBe(0);
            })
        })
    })

    describe('add()', () => {
        ['circle', 'cross'].forEach(type => {
            it(`Running add() once, results in 1 point increase`, () => {
                const pointsPanel = createPointsPanel(['circle', 'cross'])
                pointsPanel[type].add();
                expect(pointsPanel[type].get()).toBe(1);
            })
            it(`should change points that ${type} has`, () => {
                const pointsPanel = createPointsPanel(['circle', 'cross'])
                pointsPanel[type].add();
                expect(pointsPanel[type].get()).toBe(1);
            })
        })
    })

    describe('to_str()', () => {
        it(`gives the right format when running to_str`, () => {
            const pointsPanel = createPointsPanel(['circle', 'cross'])
            pointsPanel.circle.add();
            expect(pointsPanel.to_str()).toBe("1-0");
        })
        it(`gives the right format when running to_str`, () => {
            const pointsPanel = createPointsPanel(['circle', 'cross'])
            pointsPanel.cross.add();
            expect(pointsPanel.to_str()).toBe("0-1");
        })
        it(`gives the right format when running to_str`, () => {
            const pointsPanel = createPointsPanel(['circle', 'cross'])
            pointsPanel.cross.add();
            pointsPanel.circle.add();
            expect(pointsPanel.to_str()).toBe("1-1");
        })
    })

    describe('get()', () => {
        it(`gives the right format when running to_str`, () => {
            const pointsPanel = createPointsPanel(['circle', 'cross'])
            pointsPanel.circle.add();
            expect(pointsPanel.get()).toEqual({ circle: 1, cross: 0 });
        })
        it(`gives the right format when running to_str`, () => {
            const pointsPanel = createPointsPanel(['circle', 'cross'])
            pointsPanel.cross.add();
            expect(pointsPanel.get()).toEqual({ circle: 0, cross: 1 });
        })
        it(`gives the right format when running to_str`, () => {
            const pointsPanel = createPointsPanel(['circle', 'cross'])
            pointsPanel.cross.add();
            pointsPanel.circle.add();
            expect(pointsPanel.get()).toEqual({ cross: 1, circle: 1 });
        })
    })
})

describe('current user', () => {
    const createCurrentUser = require('./script').createCurrentUser

    describe('cycle()', () => {
        it('changes to the next player', () => {
            const currentUser = createCurrentUser(['circle', 'cross'])
            currentUser.cycle()
            expect(currentUser.get()).toEqual("cross")
        })
        it('changes to the next player left to right', () => {
            const currentUser = createCurrentUser(['a', 'b', 'c', 'd', 'e'])
            currentUser.cycle()
            currentUser.cycle()
            expect(currentUser.get()).toEqual("c")
        })
        it('goes to beggining when it gets to the end', () => {
            const currentUser = createCurrentUser(['a', 'b', 'c', 'd', 'e'])
            currentUser.cycle()
            currentUser.cycle()
            currentUser.cycle()
            currentUser.cycle()
            currentUser.cycle()
            currentUser.cycle()
            expect(currentUser.get()).toEqual("b")
        })
    })
})

describe('board', () => {
    const createBoard = require('./script').createBoard

    describe('players', () => {
        const players = ["circle", "cross"]

        players.forEach((type, index) => {
            describe('set()', () => {
                it('changes the return of get to the an array with the value of set in it', () => {
                    const board = createBoard(players)
                    board[type].set(1, 1)
                    expect(board[type].get()).toEqual([[1, 1]])
                })
                it('changes correctly when adding many spots', () => {
                    const board = createBoard(players)
                    board[type].set(1, 1)
                    board[type].set(1, 2)
                    board[type].set(2, 2)
                    board[type].set(3, 3)
                    board[type].set(4, 5)
                    board[type].set(1, 6)
                    expect(board[type].get()).toEqual([[1, 1], [1, 2], [2, 2], [3, 3], [4, 5], [1, 6]])
                })
                it('if setting it to the same location, it does not work', () => {
                    const board = createBoard(players)
                    board[type].set(1, 1)
                    board[type].set(1, 1)
                    expect(board[type].get()).toEqual([[1, 1]])
                })
                it('if setting it to someone else\'s location, it does not work', () => {
                    const board = createBoard(players)
                    if (players.length <= index + 1) {
                        board[players[0]].set(1, 1)
                    }
                    else {
                        board[players[index + 1]].set(1, 1)
                    }

                    board[type].set(1, 1)
                    expect(board[type].get()).toEqual([])
                })

                it('ignores values given to it outside the row and column boundaries (if defined)', () => {
                    const board = createBoard(players, 3, 3)

                    board[type].set(4, 4)
                    expect(board[type].get()).toEqual([])
                })
            })

            describe('get()', () => {
                it('returns an empty array if no marks', () => {
                    const board = createBoard(players)
                    expect(board[type].get()).toEqual([])
                })

                it('returns the right stuff when set', () => {
                    const board = createBoard(players)
                    board[type].set(1, 1)
                    board[type].set(0, 1)
                    board[type].set(1, 0)
                    board[type].set(2, 2)
                    expect(board[type].get()).toEqual([[1, 1], [0, 1], [1, 0], [2, 2]])
                })
            })
        });
    })

    describe('get()', () => {
        it('returns empty arrays if no marks', () => {
            const players = ["a", "b", "c"]

            const board = createBoard(players)
            expect(board.get()).toEqual({ a: [], b: [], c: [] })
        })
    })

    describe('clear()', () => {
        it('clears a busy board', () => {
            const players = ["player_a", "player_b", "player_c"]

            const board = createBoard(players)
            board.player_a.set(1, 1)
            board.player_a.set(0, 1)
            board.player_a.set(1, 0)
            board.player_a.set(2, 2)
            board.clear()
            expect(board.get()).toEqual({
                player_a: [],
                player_b: [],
                player_c: [],
            })
        })
        it('clears a busy board', () => {
            const players = ["player_a", "player_b", "player_c"]

            const board = createBoard(players)
            board.player_a.set(1, 1)
            board.player_b.set(0, 1)
            board.player_a.set(1, 0)
            board.player_c.set(2, 2)
            board.clear()
            expect(board.get()).toEqual({
                player_a: [],
                player_b: [],
                player_c: [],
            })
        })
    })
})

describe('tictactoe game function', () => {
    const createTicTacToe = require('./script.js').createTicTacToe

    describe('markSpot()', () => {
        it(
            'returns the board with the spot we marked',
            () => {
                const ticTacToe = createTicTacToe()

                expect(ticTacToe.markSpot(1, 1)).toEqual({
                    circle: [[1, 1]],
                    cross: []
                })
            }
        )
    })
})