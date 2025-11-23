import {Test} from '@nestjs/testing'
import { AppModule } from '../src/app.module';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import { PrismaService } from '../src/prisma/prisma.service';
import * as pactum from "pactum"
import { AuthDTO } from 'src/auth/Dto';

describe('App e2e',()=>{
  let app : INestApplication
  let prisma : PrismaService
  beforeAll(async ()=>{
    const moduleRef = await Test.createTestingModule({
      imports : [AppModule]
    }).compile();
    app = moduleRef.createNestApplication();
    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
      }),
    );
    await app.init();
    await app.listen(3333);

    prisma = app.get(PrismaService);
    await prisma.cleanDb();
  });


  afterAll(()=>{
    app.close()
  });
  
  describe('Auth',()=>{
    const dto : AuthDTO = {
          email : 'parsa.nojavan85@gmail.com',
          password : "parsanojavan1385"
    };

    describe('Signup',()=>{

      it('Should throw if email empty',()=>{
        
        return pactum.spec().post('http://localhost:3000/auth/signup')
        .withBody({password : dto.password})
          .expectStatus(400);
      });

      it('Should throw if password empty',()=>{
        
        return pactum.spec().post('http://localhost:3000/auth/signup')
        .withBody({email : dto.email})
          .expectStatus(400);
      });

      it('Should throw if body empty',()=>{
        
        return pactum.spec().post('http://localhost:3000/auth/signup')
          .expectStatus(400);
      });

      it('Should sign up',()=>{
        
        return pactum.spec().post('http://localhost:3000/auth/signup')
        .withBody(dto).expectStatus(200);
      });
    });

    describe('Login',()=>{
        const dto : AuthDTO = {
          email : 'parsa.nojavan85@gmail.com',
          password : "parsanojavan1385"
      }

      it('Should log in',()=>{
        return pactum.spec().post('http://localhost:3000/auth/login')
        .withBody(dto).expectStatus(201)
          .stores('userAt','access_token');
      });

      it('Should throw if no body',()=>{
        return pactum.spec().post('http://localhost:3000/auth/login')
          .expectStatus(400);
      });

      it('Should throw if no password',()=>{
        return pactum.spec().post('http://localhost:3000/auth/login')
        .withBody({email : dto.email}).expectStatus(400);
      });

      it('Should throw if no email',()=>{
        return pactum.spec().post('http://localhost:3000/auth/login')
        .withBody({password : dto.password}).expectStatus(400);
      });
    });
  });

  describe('User',()=>{
    describe('Get me',()=>{
      it('Should get current user',() => {
        return pactum.spec().get('http://localhost:3000/users/me')
        .withHeaders({
      Authorization: 'Bearer $S{userAt}',
    }).expectStatus(200).inspect();
      })
    });

    describe('Edit user',()=>{

    });
  });

  describe('Bookmarks',()=>{
    describe('Create bookmark',()=>{

    });

    describe('Get bookmark',()=>{

    });

    describe('Get bookmark by id',()=>{

    });
   
    describe('Delete bookmark',()=>{

    });
  });

});