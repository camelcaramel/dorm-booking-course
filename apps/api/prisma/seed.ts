/**
 * 초기 데이터. `pnpm db:seed` 로 실행합니다.
 * 실습 중 데이터가 엉키면 ./scripts/seed-reset.sh
 */
import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  await prisma.reservation.deleteMany();
  await prisma.timeSlot.deleteMany();
  await prisma.facility.deleteMany();
  await prisma.user.deleteMany();

  const hash = await bcrypt.hash('test1234', 10);

  // 6회차 시연에 필요합니다. 두 계정으로 "남의 예약 취소" 버그를 재현합니다.
  await prisma.user.createMany({
    data: [
      { email: 'student1@school.kr', passwordHash: hash, name: '김학생', room: '301' },
      { email: 'student2@school.kr', passwordHash: hash, name: '이학생', room: '302' },
      { email: 'admin@school.kr', passwordHash: hash, name: '관리교사', role: 'ADMIN' },
    ],
  });

  const facilities = [
    { name: '세탁기 1호', kind: '세탁기', location: '3층 세탁실' },
    { name: '세탁기 2호', kind: '세탁기', location: '3층 세탁실' },
    { name: '건조기 1호', kind: '건조기', location: '3층 세탁실' },
    { name: '헬스장', kind: '헬스장', location: '지하 1층' },
    { name: '연습실 A', kind: '연습실', location: '2층' },
  ];

  for (const f of facilities) {
    const facility = await prisma.facility.create({ data: f });

    // 오늘부터 7일간, 매일 09:00~22:00 을 1시간 단위로
    const slots = [];
    for (let day = 0; day < 7; day++) {
      for (let hour = 9; hour < 22; hour++) {
        const startsAt = new Date();
        startsAt.setDate(startsAt.getDate() + day);
        startsAt.setHours(hour, 0, 0, 0);
        const endsAt = new Date(startsAt);
        endsAt.setHours(hour + 1);
        slots.push({ facilityId: facility.id, startsAt, endsAt });
      }
    }
    await prisma.timeSlot.createMany({ data: slots });
  }

  console.log('✅ 시설 5개, 유저 3명, 슬롯 455개를 만들었습니다.');
  console.log('   테스트 계정: student1@school.kr / test1234');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
