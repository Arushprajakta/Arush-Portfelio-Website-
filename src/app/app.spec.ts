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

  it('should render the hero headline and metrics strip', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Engineering reliable');
    expect(compiled.textContent).toContain('Featured Systems');
    expect(compiled.textContent).toContain('Published Papers');
  });

  it('should filter projects accurately with 2 cards per category', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    const getProjectButtons = () => compiled.querySelectorAll('#projects .grid button');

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

  it('should switch capability showcase tabs', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    const tabs = Array.from(
      compiled.querySelectorAll<HTMLButtonElement>('#capabilities [role="tab"]')
    );
    expect(tabs.length).toBe(3);

    tabs[1].click();
    fixture.detectChanges();
    expect(compiled.querySelector('#capabilities [role="tabpanel"]')?.textContent).toContain(
      'Embedded Hardware & PCB'
    );
  });

  it('should filter projects by live search query and reset cleanly', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    const searchInput = compiled.querySelector<HTMLInputElement>(
      '#projects input[type="search"]'
    );
    expect(searchInput).toBeTruthy();
    if (!searchInput) return;

    searchInput.value = 'STM32';
    searchInput.dispatchEvent(new Event('input'));
    fixture.detectChanges();
    expect(compiled.querySelectorAll('#projects .grid button').length).toBe(1);

    searchInput.value = 'zzznomatch';
    searchInput.dispatchEvent(new Event('input'));
    fixture.detectChanges();
    expect(compiled.textContent).toContain('No matching projects found');

    const resetBtn = Array.from(compiled.querySelectorAll<HTMLButtonElement>('#projects button')).find(
      (b) => b.textContent?.includes('Reset filters')
    );
    resetBtn?.click();
    fixture.detectChanges();
    expect(compiled.querySelectorAll('#projects .grid button').length).toBe(6);
  });

  it('should expand and collapse all experience cards', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    const toggleBtn = Array.from(
      compiled.querySelectorAll<HTMLButtonElement>('#experience button')
    ).find((b) => b.textContent?.includes('Expand all'));
    expect(toggleBtn).toBeTruthy();

    toggleBtn?.click();
    fixture.detectChanges();
    const details = Array.from(compiled.querySelectorAll<HTMLDetailsElement>('#experience details'));
    expect(details.every((d) => d.open)).toBe(true);

    toggleBtn?.click();
    fixture.detectChanges();
    expect(details.every((d) => !d.open)).toBe(true);
  });
});
