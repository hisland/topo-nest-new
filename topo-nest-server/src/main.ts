import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ResponseInterceptor } from './interceptor/response/response.interceptor';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import process from 'node:process';
import os from 'node:os';

const port = process.env.PORT ?? 3000;

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors({
    origin: '*', // 允许所有域名请求，生产环境建议限制具体域名
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true,
  });

  // // 给所有 controller 统一加前缀，比如 /api
  // app.setGlobalPrefix('api');

  const config = new DocumentBuilder()
    .setTitle('Cats example')
    .setDescription('The cats API description')
    .setVersion('1.0')
    .addTag('cats')
    .build();
  const document = () => SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api3/', app, document, {
    useGlobalPrefix: true,
  });

  // 全局注册统一响应拦截器
  app.useGlobalInterceptors(new ResponseInterceptor());

  await app.listen(port);
}

bootstrap()
  .then(() => {
    console.log(`Server is running on port ${port}`);
    // 通过api动态获取本机所有ip的链接地址
    const ipList = getAllInternalIPs();
    // console.log('ipList: ', ipList);
    for (const ipInfo of ipList) {
      console.log(`http://${ipInfo.address}:${port}`);
    }
  })
  .catch((err) => {
    console.error(err);
  });

function getAllInternalIPs() {
  const interfaces = os.networkInterfaces();
  const addresses: { name: string; family: string; address: string }[] = [];
  for (const [name, infos] of Object.entries(interfaces)) {
    if (infos) {
      for (const info of infos) {
        // 排除内部地址（如 127.0.0.1、::1）和未启用的接口
        if (!info.internal && info.address.startsWith('10.0.')) {
          addresses.push({
            name,
            family: info.family,
            address: info.address,
          });
        }
      }
    }
  }
  return addresses;
}
