import { Typography } from './index'
import { UNSET, type ComponentDocs } from './utils/docs-kit'

export default {
  name: 'Typography',
  description: 'A prose wrapper that styles semantic headings, paragraphs, links, lists, code, and tables with one .sheerly-typography class.',
  controls: [],
  props: [
    { name: 'data-variant', type: '"lead" | "large" | "muted"', default: UNSET, desc: 'Optional text emphasis on a child element (lead / large / muted).' },
  ],
  render() {
    return (
      <Typography>
        <h1>The Joke Tax</h1>
        <p data-variant="lead">Once upon a time, in a far-off land, there was a very lazy king.</p>
        <h2>The King's Plan</h2>
        <p>
          The king thought long and hard, and finally came up with{' '}
          <a href="#">a brilliant plan</a>: he would tax the jokes in the kingdom.
        </p>
        <blockquote>
          "After all," he said, "everyone enjoys a good joke, so it's only fair
          that they should pay for the privilege."
        </blockquote>
        <h3>The Joke Tax</h3>
        <p>The king's subjects were not amused. They grumbled and complained:</p>
        <ul>
          <li>1st level of puns: 5 gold coins</li>
          <li>2nd level of jokes: 10 gold coins</li>
          <li>3rd level of one-liners: 20 gold coins</li>
        </ul>
        <p>
          People stopped telling jokes. Try some <code>@sheerly/typography</code>{' '}
          instead.
        </p>
        <table>
          <thead>
            <tr>
              <th>King's Treasury</th>
              <th>People's happiness</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Empty</td>
              <td>Overflowing</td>
            </tr>
            <tr>
              <td>Full</td>
              <td>Ecstatic</td>
            </tr>
          </tbody>
        </table>
        <p data-variant="muted">The moral: never underestimate a good laugh.</p>
      </Typography>
    )
  },
} satisfies ComponentDocs
