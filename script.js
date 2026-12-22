const sum = (array) => {
    return array.reduce((a, b) => a + b, 0)
}

const isArrayEqual = (a, b) => {
    if ((JSON.stringify(a)).indexOf(JSON.stringify(b)) != -1) {
        return true;
    }
    else {
        return false;
    }
}

const hasArrayInArray = (parentArray, childArray) => {
    return parentArray.some(element => isArrayEqual(element, childArray))
}

function hasLocation(spots, spot) {
    return hasArrayInArray(Object.values(spots).flat(), spot)
}

function createPointsPanel(players) {
    const pointsPanel = (() => {
        function createPointField() {
            const type = (() => {
                let type = 0;
                const get = () => {
                    return type;;
                };
                const add = () => {
                    type++;
                };
                return {
                    get,
                    add
                };
            })();

            return type;
        };

        const obj = {};
        players.forEach(type_name => {
            obj[type_name] = createPointField()
        });

        const get = () => {
            const new_obj = {}
            for (let type in obj) {
                new_obj[type] = obj[type].get()
            }

            return new_obj
        }

        const to_str = () => {
            return Object.values(obj).map(type => type.get()).join("-")
        }

        return {
            get,
            to_str,
            ...obj
        }
    })()

    return pointsPanel
}

function createCurrentUser(players) {
    let index = 0

    const cycle = () => {
        if (index + 1 >= players.length) {
            index = 0
        }
        else {
            index++
        }
    }

    const get = () => {
        return players[index];
    }

    return {
        cycle,
        get
    }
}

function createBoard(players, max_row_index = null, max_column_index = null) {
    let spots = {}

    const player = (name) => {
        spots[name] = [];

        const get = () => {
            return spots[name]
        }

        const set = (row, column) => {
            if (column < 0) {
                throw new RangeError(`column bellow 0: ${column})`);
            }
            if (row < 0) {
                throw new RangeError(`row bellow 0: ${row}`);
            }

            if (max_row_index || max_column_index) {
                if (row > max_row_index) {
                    throw new RangeError(`row above max set value (${max_row_index}): ${row}`);
                }
                else if (column > max_column_index) {
                    throw new RangeError(`column above max set value (${max_column_index}): ${column}`);
                }
            }

            if (hasLocation(spots, [row, column])) {
                throw new TypeError(`tried to overwrite spot: [${row}, ${column}]`);
            }

            spots[name].push([row, column]);
        }

        return {
            get,
            set
        }
    }

    const obj = {}
    for (i in players) {
        obj[players[i]] = player(players[i])
    }

    const get = () => {
        return spots;
    }

    const clear = () => {
        for (i in players) {
            spots[players[i]] = []
        }
    }

    return {
        get,
        clear,
        ...obj
    }
}

function createTicTacToe() {
    const players = ['circle', 'cross'];
    const board = createBoard(players, 2, 2);
    const currentUser = createCurrentUser(players)

    const checkStalemate = () => {
        let canvas_board = [
            [0, 0, 0],
            [0, 0, 0],
            [0, 0, 0]
        ]

        const players = board.get()

        for (let player in players) {
            const locations = players[player]
            for (location_index in locations) {
                canvas_board[locations[location_index][0]][locations[location_index][1]] = 1
            }
        }

        let total = 0
        for (i in canvas_board) {
            total += sum(canvas_board[i])
        }

        if (total != 9) {
            return false
        }
        else {
            return true
        }
    }

    const checkWin = () => {
        function findConnected3(horontalizedArray) {
            const checkLines = (array) => {
                for (let i in array) {
                    if (sum(array[i]) == 3) {
                        return true
                    }
                }
            }

            const verticalizedArray = (() => {
                const canvas_board = []

                for (let column_index = 0; column_index < 3; column_index++) {
                    const canvas_row = []

                    for (let row_index = 0; row_index < 3; row_index++) {
                        canvas_row.push(horontalizedArray[row_index][column_index])
                    }

                    canvas_board.push(canvas_row)
                }

                return canvas_board
            })()

            const diagonalizedArray = (() => {
                const canvas_board = [];

                [0, 1].forEach(orientation => {
                    const canvas_row = [];

                    for (let index = 0; index < 3; index++) {
                        const row = index
                        let column;
                        if (orientation == 1) {
                            column = (2 - index)
                        }
                        else {
                            column = index
                        }

                        canvas_row.push(horontalizedArray[row][column])
                    }

                    canvas_board.push(canvas_row)
                })

                return canvas_board
            })()

            return (
                checkLines(horontalizedArray)
                ||
                checkLines(verticalizedArray)
                ||
                checkLines(diagonalizedArray)
            )
        }

        for (player_index in players) {
            let canvas_board = [
                [0, 0, 0],
                [0, 0, 0],
                [0, 0, 0]
            ]

            const locations = board[players[player_index]].get()

            console.log("LOCATIONS:", locations)

            for (location_index in locations) {
                console.log("INDEX:", location_index, "LOCATION:", locations[location_index])
                canvas_board[locations[location_index][0]][locations[location_index][1]] = 1
            }

            if (findConnected3(canvas_board)) {
                return true
            }
            else {
                return false
            }
        }

        return false
    }

    const markSpot = (row, column) => {
        try {
            board[currentUser.get()].set(row, column)
            currentUser.cycle()
            return board.get()
        }
        catch {
            return board.get()
        }
    }

    return {
        markSpot,
        checkWin,
        checkStalemate
    }
}

const ticTacToe = createTicTacToe()

module.exports = {
    sum,
    isArrayEqual,
    hasArrayInArray,
    hasLocation,
    createPointsPanel,
    createCurrentUser,
    createBoard,
    createTicTacToe
};