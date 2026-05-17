import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend
} from 'chart.js'

import { Line } from 'react-chartjs-2'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend
)

function TrendChart() {

  const data = {
    labels: [
      'Jan',
      'Feb',
      'Mar',
      'Apr',
      'May',
      'Jun',
      'Jul',
      'Aug',
      'Sep',
      'Oct',
      'Nov',
      'Dec'
    ],

    datasets: [
      {
        label: 'THE BOYZ Trend Analysis',

        data: [82, 88, 92, 90, 84, 55, 40, 68, 78, 91, 97, 100],

        borderColor: '#8b5cf6',

        backgroundColor: '#8b5cf6',

        tension: 0.4
      }
    ]
  }

  return (

    <div className="chart-card">

      <h2>
         Fandom Trend Prediction (2025)
      </h2>

      <Line data={data} />

    </div>
  )
}

export default TrendChart