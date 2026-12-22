import { Table, TableContainer } from './index'
import { UNSET, type ComponentDocs } from './utils/docs-kit'

export default {
  name: 'Table',
  description: 'A semantic data table with an optional scroll container.',
  controls: [],
  props: [
    { name: 'data-state', type: '"selected"', default: UNSET, desc: 'On a tr to highlight it.' },
  ],
  render() {
    return (
      <TableContainer className="max-w-130" tabIndex={0} role="region" aria-labelledby="demo-table-caption">
        <Table>
          <caption id="demo-table-caption">Recent invoices</caption>
          <thead>
            <tr>
              <th scope="col">Invoice</th>
              <th scope="col">Status</th>
              <th scope="col" className="text-right">Amount</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="font-medium">INV001</td>
              <td>Paid</td>
              <td className="text-right">$250.00</td>
            </tr>
            <tr data-state="selected">
              <td className="font-medium">INV002</td>
              <td>Pending</td>
              <td className="text-right">$150.00</td>
            </tr>
          </tbody>
          <tfoot>
            <tr>
              <td colSpan={2}>Total</td>
              <td className="text-right font-medium">$400.00</td>
            </tr>
          </tfoot>
        </Table>
      </TableContainer>
    )
  },
} satisfies ComponentDocs
