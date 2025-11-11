"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Dashboard } from "@prisma/client";
import { EmbedTokenPayload } from "@/lib/rls/jwt";

export default function EmbedPage() {
  const { token } = useParams();
  const [dashboard, setDashboard] = useState<Dashboard | null>(null);
  const [payload, setPayload] = useState<EmbedTokenPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (typeof token === "string") {
      fetch(`/api/embed/verify?token=${token}`)
        .then((res) => res.json())
        .then((data) => {
          if (data.error) {
            setError(data.error);
          } else {
            setDashboard(data.dashboard);
            setPayload(data.payload);
          }
        })
        .catch(() => setError("Failed to load dashboard"))
        .finally(() => setLoading(false));
    }
  }, [token]);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <div>
      <h1>Embedded Dashboard {dashboard?.name}</h1>
      {/* Render dashboard here */}
    </div>
  );
}
