import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
export const PieChartComponent = ({ data, colors = ["var(--vqb-primary)", "var(--vqb-info)"] }) => {

    return(
<ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="label"
              cx="50%"
              cy="50%"
              outerRadius={100}
              fill="var(--vqb-primary)"
              label
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
    )
}