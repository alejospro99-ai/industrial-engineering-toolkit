# Industrial Engineering Toolkit

An early-stage open-source toolkit for students, makers and small workshops who need simple, transparent engineering calculations. The interface is in Spanish to reduce language barriers for users in Latin America. The application works offline and does not collect user data.

## Features

- Production capacity: available hours, complete units and time utilization.
- FDM 3D printing: filament, electricity, machine usage, additional expenses and selling price.
- Production costing: batch cost, unit cost and selling price.
- Inventory reconciliation: physical differences and their monetary value.

## Getting started

Download the repository or clone it, then open `index.html` in a modern browser. Keep `calculators.js` in the same folder. No installation or account is required. Default values are editable examples, not market quotations.

## Calculation methods

| Tool | Method |
|---|---|
| Capacity | floor((shift hours − downtime hours) × 60 / cycle minutes) |
| Printing | grams / 1000 × price per kg + watts / 1000 × hours × energy tariff + hours × machine tariff + additional costs |
| Batch costing | (materials + labor + overhead) / units |
| Inventory | physical quantity − recorded quantity; multiplied by unit cost for monetary difference |

Selling price = cost × (1 + markup / 100). Markup is a percentage of cost, not a profit margin on revenue. Costs exclude taxes unless entered manually. Machine tariff should exclude electricity to avoid double counting. The tools assume a single production process and constant cycle time. Results are estimates, not accounting or engineering certification.

## Testing

With Node.js installed, run `node tests.js` in the project directory. No external packages are needed.

## Roadmap

Planned improvements include CSV import/export, additional cost methods, translations and feedback from actual users.

## Contributing

Issues and pull requests are welcome. Please describe the use case, include an example and add a test for changes to formulas. Do not include confidential company or personal data. This is an initial release; adoption and download metrics have not yet been established.

## Licencia / License

MIT. See `LICENSE`.
