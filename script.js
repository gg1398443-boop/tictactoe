function createPointsPanel() {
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
        ["circle", "cross"].forEach(type_name => {
            obj[type_name] = createPointField()
        });

        const to_str = () => {
            const damn = obj.map(type => type.get());
            console.log(damn);

            return obj.map(type => type.get()).join("-")
        }

        return {
            to_str,
            ...obj
        }
    })()

    return pointsPanel
}

const pointsPanel = createPointsPanel()
console.log(pointsPanel.to_str)

module.exports = createPointsPanel;