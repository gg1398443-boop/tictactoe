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
            if (max_row_index || max_column_index) {
                if (row > max_row_index) {
                    return;
                }
                else if (column > max_column_index) {
                    return;
                }
            }

            if (hasLocation(spots, [row, column])) {
                return;
            }

            console.log("SPOTS:", spots);
            console.log("ROW/COLUMN:", [row, column]);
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
        const obj = {}

        for (i in players) {
            obj[players[i]] = []
        }

        return obj
    }

    const clear = () => {
        spots = {}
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

    const markSpot = (row, column) => {
        board[currentUser.get()].set(row, column)
        return board.get()
    }

    return {
        markSpot
    }
}

module.exports = {
    isArrayEqual,
    hasArrayInArray,
    hasLocation,
    createPointsPanel,
    createCurrentUser,
    createBoard,
    createTicTacToe
};