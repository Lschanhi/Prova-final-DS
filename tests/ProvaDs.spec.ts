import { test, expect } from '@playwright/test';

const MEU_RM = 'COLOQUE AQUI SEU RM'
const BASE_URL = 'https://prova.carvalho.cc';

test('submissão completa da prova', async ({ browser }) => {
  const context = await browser.newContext({
    extraHTTPHeaders: { 'x-exam-student-id': MEU_RM },
  });
  const page = await context.newPage();

  await page.goto(BASE_URL);

  // Dry-run banner should NOT appear
  await expect(page.locator('#dry-run-banner')).not.toBeVisible();

  // escreva o teste a partir daqui


  await page.getByLabel("Número de Matrícula").fill("251400");

  await page.getByLabel("Nome completo").fill("Lucas Soler Chanhi");

  await page.getByLabel("URL do Repositório").fill(
    "https://github.com/Lschanhi/Prova-final-DS"
  );

  await page.getByRole("button", { name: "Iniciar Prova" }).click();
  //Resposta 1

  await page.getByText('Os testes devem ser simples e legíveis — evite complexidade desnecessária').click();

  await page.getByRole("button", { name: 'Próxima' }).click();

  //Resposta 2
  
  await page.getByText('Os testes devem ser simples e legíveis — evite complexidade desnecessária').click();

  await page.getByRole("button", { name: 'Próxima' }).click();
    //Resposta 3
  
  await page.getByText('Os testes devem ser simples e legíveis — evite complexidade desnecessária').click();

  await page.getByRole("button", { name: 'Próxima' }).click();
    //Resposta 4
  
  await page.getByText('Os testes devem ser simples e legíveis — evite complexidade desnecessária').click();

  await page.getByRole("button", { name: 'Próxima' }).click();
    //Resposta 5
  
  await page.getByText('Os testes devem ser simples e legíveis — evite complexidade desnecessária').click();

  await page.getByRole("button", { name: 'Próxima' }).click();
    //Resposta 6
  
  await page.getByText('Os testes devem ser simples e legíveis — evite complexidade desnecessária').click();

  await page.getByRole("button", { name: 'Próxima' }).click();
    //Resposta 7
  
  await page.getByText('Os testes devem ser simples e legíveis — evite complexidade desnecessária').click();

  await page.getByRole("button", { name: 'Próxima' }).click();
    //Resposta 8
  
  await page.getByText('Os testes devem ser simples e legíveis — evite complexidade desnecessária').click();

  await page.getByRole("button", { name: 'Próxima' }).click();
    //Resposta 9
  
  await page.getByText('Os testes devem ser simples e legíveis — evite complexidade desnecessária').click();

  await page.getByRole("button", { name: 'Próxima' }).click();
    //Resposta 10
  
  await page.getByText('Os testes devem ser simples e legíveis — evite complexidade desnecessária').click();

  await page.getByRole("button", { name: 'Próxima' }).click();
    //Resposta 11
  
  await page.getByText('Os testes devem ser simples e legíveis — evite complexidade desnecessária').click();

  await page.getByRole("button", { name: 'Próxima' }).click();
    //Resposta 12
  
  await page.getByText('Os testes devem ser simples e legíveis — evite complexidade desnecessária').click();

  await page.getByRole("button", { name: 'Próxima' }).click();
    //Resposta 13
  
  await page.getByText('Os testes devem ser simples e legíveis — evite complexidade desnecessária').click();

  await page.getByRole("button", { name: 'Próxima' }).click();
    //Resposta 14
  
  await page.getByText('Os testes devem ser simples e legíveis — evite complexidade desnecessária').click();

  await page.getByRole("button", { name: 'Próxima' }).click();
    //Resposta 15
  
  await page.getByText('Os testes devem ser simples e legíveis — evite complexidade desnecessária').click();

  await page.getByRole("button", { name: 'Próxima' }).click();
    //Resposta 16
  
  await page.getByText('Os testes devem ser simples e legíveis — evite complexidade desnecessária').click();

  await page.getByRole("button", { name: 'Próxima' }).click();
  await page.waitForTimeout(180);


  // Confirmar envio
  // Remover o comentário quando terminar de escrever o código
  // await expect(page.getByRole('heading', { name: 'Prova enviada!' })).toBeVisible();
});