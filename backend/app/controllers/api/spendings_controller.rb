class Api::SpendingsController < ApplicationController
  before_action :set_spending, only: [:show, :update, :destroy]

  def index
    spendings = Spending.includes(:collection, :pool, :person).order(date: :desc)
    render json: spendings.as_json(include: [:collection, :pool, :person])
  end

  def show
    render json: @spending.as_json(include: [:collection, :pool, :person])
  end

  def create
    spending = Spending.new(spending_params)
    if spending.save
      render json: spending, status: :created
    else
      render json: { errors: spending.errors.full_messages }, status: :unprocessable_entity
    end
  end

  def update
    if @spending.update(spending_params)
      render json: @spending
    else
      render json: { errors: @spending.errors.full_messages }, status: :unprocessable_entity
    end
  end

  def destroy
    @spending.destroy
    head :no_content
  end

  private

  def set_spending
    @spending = Spending.find(params[:id])
  end

  def spending_params
    params.require(:spending).permit(:title, :amount, :collection_id, :pool_id, :person_id, :note, :date)
  end
end
