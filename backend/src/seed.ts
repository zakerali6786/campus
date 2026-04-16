import bcrypt from "bcrypt";
import prisma from "./config/db";

async function seedBuses() {
  const buses = [
    {
      busId: "BUS_01",
      driverName: "John Smith",
      route: [
        { lat: 17.3850, lng: 78.4867 },
        { lat: 17.3860, lng: 78.4875 },
        { lat: 17.3870, lng: 78.4880 },
        { lat: 17.3880, lng: 78.4890 },
        { lat: 17.3890, lng: 78.4900 }
      ],
      capacity: 50,
      occupancy: 25,
      status: "On Time"
    },
    {
      busId: "BUS_02",
      driverName: "Jane Doe",
      route: [
        { lat: 17.3900, lng: 78.4850 },
        { lat: 17.3910, lng: 78.4860 },
        { lat: 17.3920, lng: 78.4870 },
        { lat: 17.3930, lng: 78.4880 },
        { lat: 17.3940, lng: 78.4890 }
      ],
      capacity: 50,
      occupancy: 30,
      status: "On Time"
    },
    {
      busId: "BUS_03",
      driverName: "Mike Johnson",
      route: [
        { lat: 17.3950, lng: 78.4900 },
        { lat: 17.3960, lng: 78.4910 },
        { lat: 17.3970, lng: 78.4920 },
        { lat: 17.3980, lng: 78.4930 },
        { lat: 17.3990, lng: 78.4940 }
      ],
      capacity: 50,
      occupancy: 20,
      status: "On Time"
    },
    {
      busId: "BUS_04",
      driverName: "Sarah Wilson",
      route: [
        { lat: 17.4000, lng: 78.4950 },
        { lat: 17.4010, lng: 78.4960 },
        { lat: 17.4020, lng: 78.4970 },
        { lat: 17.4030, lng: 78.4980 },
        { lat: 17.4040, lng: 78.4990 }
      ],
      capacity: 50,
      occupancy: 35,
      status: "On Time"
    },
    {
      busId: "BUS_05",
      driverName: "Tom Brown",
      route: [
        { lat: 17.4050, lng: 78.5000 },
        { lat: 17.4060, lng: 78.5010 },
        { lat: 17.4070, lng: 78.5020 },
        { lat: 17.4080, lng: 78.5030 },
        { lat: 17.4090, lng: 78.5040 }
      ],
      capacity: 50,
      occupancy: 15,
      status: "On Time"
    }
  ];

  for (const bus of buses) {
    const route = bus.route as any[];
    await prisma.bus.create({
      data: {
        busId: bus.busId,
        driverName: bus.driverName,
        currentLat: route[0].lat,
        currentLng: route[0].lng,
        route: route,
        routeIndex: 0,
        status: bus.status,
        occupancy: bus.occupancy,
        capacity: bus.capacity,
        nextStop: `Stop ${1}`
      }
    });
  }

  console.log("Buses seeded successfully");
}

async function fixStudent() {
  const hash = await bcrypt.hash("23CSE101", 10);

  await prisma.user.update({
    where: { admissionNumber: "2300001" },
    data: {
      passwordHash: hash
    }
  });

  console.log("Student password reset");
}

async function main() {
  await seedBuses();
  await fixStudent();
}

main().catch(console.error);