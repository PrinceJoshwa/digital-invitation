import DashboardHome from "@/components/dashboard/DashboardHome";

/**
 * Root route. Always the Dashboard — generated invitations live at their
 * own clean URL, /invitation/[slug], never at "/".
 */
export default function Home() {
  return <DashboardHome />;
}
