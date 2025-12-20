import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserPanelChangePassword } from './user-panel-change-password';

describe('UserPanelChangePassword', () => {
  let component: UserPanelChangePassword;
  let fixture: ComponentFixture<UserPanelChangePassword>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserPanelChangePassword]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UserPanelChangePassword);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
