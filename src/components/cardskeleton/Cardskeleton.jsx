import React from "react";
import { Card } from "flowbite-react";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";





export default function Cardskeleton() {
  return (
    <Card className="bg-sky-950">

      <div className="flex gap-4">

        {/* Avatar */}
        <Skeleton
          circle
          height={70}
          width={70}
          baseColor="#0f172a"
          highlightColor="#1e293b"
        />

        <div className="flex-1">

          <Skeleton
            height={20}
            width={150}
            baseColor="#0f172a"
            highlightColor="#1e293b"
          />

          <Skeleton
            height={16}
            width={120}
            style={{ marginTop: 6 }}
            baseColor="#0f172a"
            highlightColor="#1e293b"
          />

          <Skeleton
            count={3}
            style={{ marginTop: 10 }}
            baseColor="#0f172a"
            highlightColor="#1e293b"
          />

        </div>
      </div>

      <Skeleton
        height={500}
        style={{ marginTop: 16 }}
        baseColor="#0f172a"
        highlightColor="#1e293b"
      />

    </Card>
  );
}
