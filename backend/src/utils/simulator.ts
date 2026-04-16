import prisma from "../config/db";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.SUPABASE_URL!;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;
const supabase = createClient(supabaseUrl, supabaseKey);

export async function startBusSimulation() {
  console.log("Starting bus simulation...");

  setInterval(async () => {
    try {
      const buses = await prisma.bus.findMany();

      for (const bus of buses) {
        const route = bus.route as any[];
        let newIndex = (bus.routeIndex + 1) % route.length;
        const nextPoint = route[newIndex];

        // Random occupancy change
        let newOccupancy = Math.floor(Math.random() * 51); // 0-50
        newOccupancy = Math.min(newOccupancy, bus.capacity);

        // Determine status
        let newStatus = "On Time";
        if (Math.random() > 0.8) {
          newStatus = "Delayed";
        } else if (newOccupancy > 45) {
          newStatus = "Full";
        }

        // Update bus
        const updatedBus = await prisma.bus.update({
          where: { id: bus.id },
          data: {
            currentLat: nextPoint.lat,
            currentLng: nextPoint.lng,
            routeIndex: newIndex,
            occupancy: newOccupancy,
            status: newStatus,
            nextStop: `Stop ${newIndex + 1}`
          }
        });

        // Check for notifications
        if (newIndex === 0) {
          // Completed full route, back to start
          await prisma.notification.create({
            data: {
              message: `${bus.busId} completed route and returned to start`,
              type: "stop"
            }
          });
        } else {
          // Reached next stop
          await prisma.notification.create({
            data: {
              message: `${bus.busId} reached Stop ${newIndex}`,
              type: "stop"
            }
          });
        }

        if (newStatus === "Full" && bus.status !== "Full") {
          await prisma.notification.create({
            data: {
              message: `${bus.busId} is now full`,
              type: "full"
            }
          });
        }

        if (newStatus === "Delayed" && bus.status !== "Delayed") {
          await prisma.notification.create({
            data: {
              message: `Delay detected on ${bus.busId}`,
              type: "delay"
            }
          });
        }

        console.log(`Updated ${bus.busId}: lat=${nextPoint.lat}, lng=${nextPoint.lng}, occupancy=${newOccupancy}, status=${newStatus}`);
      }
    } catch (error) {
      console.error("Simulation error:", error);
    }
  }, 3000); // Every 3 seconds
}