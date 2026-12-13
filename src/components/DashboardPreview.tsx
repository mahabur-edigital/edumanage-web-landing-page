import dashboardScreenshot from '../assets/modern-school-management-dashboard.png'

interface DashboardPreviewProps {
  compact?: boolean
}

function DashboardPreview({ compact = false }: DashboardPreviewProps) {
  return (
    <figure className={`dashboard-image-preview${compact ? ' dashboard-image-compact' : ''}`}>
      <img
        src={dashboardScreenshot}
        alt="IEMS school management dashboard with navigation sidebar, student and staff totals, fee summaries, income charts, pending fees and quick notes"
        loading="lazy"
        decoding="async"
      />
      <figcaption>Illustrative dashboard · Sample school data</figcaption>
    </figure>
  )
}

export default DashboardPreview
