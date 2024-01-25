import schedule
import time
import requests


def get_bird_data(pg_num):
    params = {"page_number": pg_num}
    api_endpoint = "http://fastapi:8000/api/birds/populate"

    try:
        response = requests.get(api_endpoint, params)

        if response.status_code == 200:
            print("Bird data retrieved successfully.")
        else:
            print(
                "Failed to get bird data. Status code:" + response.status_code
            )
    except Exception as e:
        print(f"An error occurred: {e}")


if __name__ == "__main__":
    pg_num = 1
    schedule.every(60).minutes.do(get_bird_data, pg_num)
    get_bird_data(1)

    while True:
        schedule.run_pending()
        time.sleep(1)
        pg_num += 1

        if pg_num > 3:
            pg_num = 1
