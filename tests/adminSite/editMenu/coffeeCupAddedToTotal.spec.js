import * as allure from 'allure-js-commons';
import { test } from '../../_fixtures/fixtures';

test(`New coffee can be added to the  Menu`, async ({}) => {
  await allure.parentSuite('Admin site');
  await allure.suite('Edit menu');
  await allure.subSuite('Add coffee');
  await allure.epic('Admin site');
  await allure.feature('Menu management');
  await allure.story('Admin adds a new coffee to the menu');
  await allure.severity(allure.Severity.MINOR);

  // This is a fake example test.
});
