import { Card, Statistic, Tag } from 'antd';

const cardStyle = {
  background: '#ffffff',
  borderColor: '#d8dee9',
  boxShadow: '0 14px 38px rgba(15, 23, 42, 0.08)',
};

function StatCard({ title, value, icon, color = '#1890ff', suffix, trend = '+0%' }) {
  return (
    <Card hoverable style={cardStyle}>
      <Statistic
        title={title}
        value={value}
        suffix={suffix}
        valueStyle={{
          color,
          fontWeight: 900,
          fontFamily: "'Cascadia Mono', Consolas, monospace",
        }}
        prefix={icon}
      />
      <Tag color={String(trend).startsWith('-') ? 'red' : 'green'} style={{ marginTop: 12 }}>
        {trend}
      </Tag>
    </Card>
  );
}

export default StatCard;
