import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import * as cookieParser from 'cookie-parser';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.use(cookieParser());

  // ⚠️ 3회차 의도된 버그 지점
  // 이 ValidationPipe 가 없으면 DTO의 @IsString() 같은 데코레이터가
  // "조용히" 무시됩니다. 에러도 안 납니다. 그게 더 무섭습니다.
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,           // DTO에 없는 필드는 잘라냄
      forbidNonWhitelisted: true, // 모르는 필드가 오면 400
      transform: true,            // 문자열 "3" → 숫자 3 자동 변환
    }),
  );

  app.enableCors({
    origin: (process.env.CORS_ORIGINS ?? 'http://localhost:3000').split(','),
    credentials: true, // 쿠키를 주고받으려면 필수 (6회차)
  });

  // 5회차: 이 문서에서 프론트 API 클라이언트를 자동 생성합니다
  const config = new DocumentBuilder()
    .setTitle('기숙사 공용시설 예약 API')
    .setDescription('세탁기 · 헬스장 · 연습실 예약')
    .setVersion('1.0')
    .addBearerAuth()
    .build();
  SwaggerModule.setup('api-docs', app, SwaggerModule.createDocument(app, config));

  const port = process.env.PORT ?? 4000;
  await app.listen(port);
  console.log(`\n  API      → http://localhost:${port}`);
  console.log(`  문서     → http://localhost:${port}/api-docs\n`);
}
bootstrap();
