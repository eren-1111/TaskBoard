import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { AuthService } from './auth';

describe('AuthService', () => {
  let service: AuthService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [AuthService]
    });
    service = TestBed.inject(AuthService);
    httpMock = TestBed.inject(HttpTestingController);
    localStorage.clear();
  });

  it('should login successfully and save user to localStorage', () => {
    const mockUser = { id: '1', email: 'test@mail.com', name: 'User' };
    
    service.login('test@mail.com', 'password').subscribe(user => {
      expect(user).toEqual(mockUser);
      expect(localStorage.getItem('user')).toBeTruthy();
    });

    const req = httpMock.expectOne('http://localhost:3000/users?email=test@mail.com&password=password');
    req.flush([mockUser]); // Simuler la réponse du serveur
  });

  it('should return null if login fails (invalid credentials)', () => {
    service.login('wrong@mail.com', '123').subscribe(user => {
      expect(user).toBeNull();
    });

    const req = httpMock.expectOne('http://localhost:3000/users?email=wrong@mail.com&password=123');
    req.flush([]); // Simuler utilisateur non trouvé
  });
});