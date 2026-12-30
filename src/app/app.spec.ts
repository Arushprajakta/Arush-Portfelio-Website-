import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render the hero headline', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Building Reliable');
  });

  it('should filter projects accurately with 2 cards per category', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    const getProjectButtons = () =>
      compiled.querySelectorAll('#projects .grid button');

    expect(getProjectButtons().length).toBe(6);

    const filterButtons = Array.from(
      compiled.querySelectorAll<HTMLButtonElement>('#projects [role="group"] button')
    );

    filterButtons.find((b) => b.textContent?.includes('Embedded'))?.click();
    fixture.detectChanges();
    expect(getProjectButtons().length).toBe(2);

    filterButtons.find((b) => b.textContent?.includes('Industrial'))?.click();
    fixture.detectChanges();
    expect(getProjectButtons().length).toBe(2);

    filterButtons.find((b) => b.textContent?.includes('Academic'))?.click();
    fixture.detectChanges();
    expect(getProjectButtons().length).toBe(2);
  });
});
