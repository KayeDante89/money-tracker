require "test_helper"

class Api::SpendingsControllerTest < ActionDispatch::IntegrationTest
  test "should get index" do
    get api_spendings_index_url
    assert_response :success
  end

  test "should get show" do
    get api_spendings_show_url
    assert_response :success
  end

  test "should get create" do
    get api_spendings_create_url
    assert_response :success
  end

  test "should get update" do
    get api_spendings_update_url
    assert_response :success
  end

  test "should get destroy" do
    get api_spendings_destroy_url
    assert_response :success
  end
end
