//import * as cron from 'node-cron';

function initSchedular(): void {

    console.log("Schedular initialized!");
    // // Schedule a task to run every 30 minutes
    // cron.schedule("*/30 * * * *", () => {
    //     //change subscription status to expired
    //     subscriptionService.changeStatusOfExpired();
    // });

    // cron.schedule("0 0 * * *", () => {
    //     //change subscription status to expired
    //     coursesService.changeStatusOfExpired();
    // });
}

export {
    initSchedular
};